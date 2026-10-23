/* video-share.js - Share/download ayah as a video (image + audio)
 *
 * v31: extends the existing share-as-image feature with a new "Share as Video"
 * option. The video shows the ayah image (same as the share-image feature
 * generates) and plays the ayah's audio with the chosen reciter. The video
 * length equals the audio length.
 *
 * How it works:
 *   1. Render the ayah image to a <canvas> element (same layout as share-image)
 *   2. Load the ayah audio (from everyayah.com or the cache)
 *   3. Use a MediaStream that combines:
 *      - Canvas captureStream() for video frames
 *      - Web Audio API to route the audio into the stream
 *   4. Use MediaRecorder to record the stream into a WebM blob
 *   5. When the audio ends, stop recording
 *   6. Offer the blob for download or share via navigator.share()
 *
 * Browser support:
 *   - Chrome/Edge: full support (WebM with VP8/VP9 + Opus audio)
 *   - Firefox: full support
 *   - Safari: partial - Safari supports MediaRecorder but outputs MP4 in
 *     newer versions. For older Safari, we fall back to audio-only download.
 *
 * The video file is WebM format (most widely supported for canvas recording).
 *
 * Public API:
 *   BacaVideoShare.createAyahVideo({
 *     arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
 *     transliteration: "Bismillah ir-Rahman ir-Raheem",
 *     translation: "In the name of Allah, the Most Gracious, the Most Merciful.",
 *     reference: "Al-Fatihah 1:1",
 *     surahName: "Al-Fatihah",
 *     surahNum: 1,
 *     ayahNum: 1,
 *     reciterId: "mishari",
 *     reciterName: "Mishary Alafasy",
 *     theme: "dark" | "light"
 *   }) -> Promise<{ success, blob, url, filename, error }>
 */

(function () {
  'use strict';

  window.BacaVideoShare = window.BacaVideoShare || {};

  // === HELPERS ===

  function showToast(msg) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
    } else {
      var t = document.getElementById('toast');
      if (t) {
        t.textContent = msg;
        t.classList.add('show');
        setTimeout(function () { t.classList.remove('show'); }, 4000);
      }
    }
  }

  function sanitizeFilename(s) {
    return String(s || '')
      .replace(/[\\/:*?"<>|]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // === RECITER URL HELPERS ===
  // v32 FIX: use window.getAyahAudioUrl() from script.js if available (it
  // has the full RECITERS array with correct folder names). Fall back to
  // the local map with CORRECT folder names (verified against everyayah.com).

  var RECITER_FOLDERS = {
    'mishari': 'Alafasy_128kbps',
    'sudais': 'Abdurrahmaan_As-Sudais_192kbps',
    'ali_jaber': 'Ali_Jaber_64kbps',
    'abdulbasit': 'Abdul_Basit_Murattal_192kbps',
    'abdulbasit_mj': 'Abdul_Basit_Mujawwad_128kbps',
    'husary': 'Husary_128kbps',
    'husary_muj': 'Husary_128kbps_Mujawwad',
    'minshawi': 'Minshawy_Murattal_128kbps',
    'shaatree': 'Abu_Bakr_Ash-Shaatree_128kbps',
    'muaiqly': 'Maher_AlMuaiqly_64kbps',
    'shuraym': 'Saood_ash-Shuraym_128kbps',
    'hudhaify': 'Hudhaify_128kbps',
    'ajamy': 'ahmed_ibn_ali_al_ajamy_128kbps',
    'jibreel': 'Muhammad_Jibreel_128kbps',
    'ayyoub': 'Muhammad_Ayyoub_128kbps',
    'ghamdi': 'Ghamadi_40kbps',
    'basfar': 'Abdullah_Basfar_192kbps',
    'matroud': 'Abdullah_Matroud_128kbps',
    'juhaynee': 'Abdullaah_3awwaad_Al-Juhaynee_128kbps',
    'johany': 'Abdullah_Al-Johany_128kbps',
    'tablawi': 'Mohammad_al_Tablaway_128kbps',
    'rifai': 'Hani_Rifai_192kbps',
    'qasim': 'Muhsin_Al_Qasim_192kbps',
    'neana': 'Ahmed_Neana_128kbps',
    'ayman_swed': 'Ayman_Sowaid_64kbps',
  };

  function pad3(n) { return String(n).padStart(3, '0'); }

  function getAyahAudioUrl(surahNum, ayahNum, reciterId) {
    // v32: try to use script.js's getAyahAudioUrl first (it has the full
    // RECITERS array with proper folder names + fullSurahOnly handling)
    if (typeof window.getAyahAudioUrl === 'function') {
      try {
        return window.getAyahAudioUrl(surahNum, ayahNum, reciterId);
      } catch (e) { /* fall through to local implementation */ }
    }
    var folder = RECITER_FOLDERS[reciterId] || RECITER_FOLDERS['mishari'];
    var s = pad3(surahNum);
    var a = pad3(ayahNum);
    return 'https://everyayah.com/data/' + folder + '/' + s + a + '.mp3';
  }

  // === CANVAS RENDERING ===
  // v37: DYNAMIC canvas height. Instead of a fixed 1080x1080 square, the
  // canvas height is calculated based on the actual content:
  //   1. Measure Arabic, transliteration, and translation line counts
  //   2. Calculate total content height
  //   3. Set canvas height = max(1080, contentHeight + padding)
  // This prevents long ayahs from being clipped at the bottom.
  //
  // Layout (top to bottom):
  //   - Baca logo + subtitle (top, ~150px)
  //   - Arabic text (dynamic font size, centered)
  //   - Transliteration (italic, 24px)
  //   - Translation (20px)
  //   - Reference + reciter name (bottom, ~100px)

  function renderAyahToCanvas(canvas, ctx, opts) {
    var W = 1080;
    var isLight = opts.theme === 'light';
    var maxWidth = W - 200;  // 880px available text width

    var arabic = opts.arabic || '';
    var translit = opts.transliteration || '';
    var translation = opts.translation || '';
    var ref = opts.reference || '';
    var reciter = opts.reciterName || '';

    // --- STEP 1: Determine Arabic font size ---
    var arabicFontSize = 56;
    ctx.font = arabicFontSize + 'px "Amiri Quran", "Amiri", "Noto Naskh Arabic", "Scheherazade New", serif';

    // Shrink if widest word overflows
    var arabicWords = arabic.split(/\s+/);
    var widestWord = 0;
    for (var aw = 0; aw < arabicWords.length; aw++) {
      var ww = ctx.measureText(arabicWords[aw]).width;
      if (ww > widestWord) widestWord = ww;
    }
    while (widestWord > maxWidth && arabicFontSize > 24) {
      arabicFontSize -= 2;
      ctx.font = arabicFontSize + 'px "Amiri Quran", "Amiri", "Noto Naskh Arabic", "Scheherazade New", serif';
      widestWord = 0;
      for (var aw2 = 0; aw2 < arabicWords.length; aw2++) {
        var w2 = ctx.measureText(arabicWords[aw2]).width;
        if (w2 > widestWord) widestWord = w2;
      }
    }
    // v37: allow up to 8 lines (was 4) since canvas is now dynamic height
    var testLines = wrapText(ctx, arabic, maxWidth);
    while (testLines.length > 8 && arabicFontSize > 24) {
      arabicFontSize -= 2;
      ctx.font = arabicFontSize + 'px "Amiri Quran", "Amiri", "Noto Naskh Arabic", "Scheherazade New", serif';
      testLines = wrapText(ctx, arabic, maxWidth);
    }

    // --- STEP 2: Measure all sections ---
    // v38: significantly increased all gaps to prevent text merging
    var arabicLineHeight = arabicFontSize * 1.9;
    var arabicLines = wrapText(ctx, arabic, maxWidth);
    var arabicBlockHeight = arabicLines.length * arabicLineHeight;

    var translitLineHeight = 38;
    var translitGapFromArabic = 80;  // v38: was 50, increased to prevent merge
    var translitLines = [];
    if (translit) {
      ctx.font = 'italic 24px "Poppins", sans-serif';
      translitLines = wrapText(ctx, translit, maxWidth);
    }
    var translitBlockHeight = translit ? translitLines.length * translitLineHeight + translitGapFromArabic : 0;

    var translitGapToTranslation = 80;  // v38: was 55, increased to prevent merge
    var transLineHeight = 34;
    var transLines = [];
    if (translation) {
      ctx.font = '20px "Poppins", sans-serif';
      transLines = wrapText(ctx, translation, maxWidth);
    }
    var transBlockHeight = translation ? transLines.length * transLineHeight + (translit ? translitGapToTranslation : 60) : 0;

    // --- STEP 3: Calculate total canvas height ---
    var topPadding = 180;     // Baca logo + subtitle area
    var bottomPadding = 130;  // Reference + reciter name area
    var contentHeight = arabicBlockHeight + translitBlockHeight + transBlockHeight;
    var H = Math.max(1080, topPadding + contentHeight + bottomPadding);

    // Set canvas dimensions
    canvas.width = W;
    canvas.height = H;

    // --- STEP 4: Render background ---
    // v38: colors matched to the user's design screenshots
    if (isLight) {
      var gradL = ctx.createLinearGradient(0, 0, W, H);
      gradL.addColorStop(0, '#FCFAF0');   // warm cream paper
      gradL.addColorStop(1, '#FCFAF0');
      ctx.fillStyle = gradL;
    } else {
      var gradD = ctx.createLinearGradient(0, 0, W, H);
      gradD.addColorStop(0, '#000A0A');   // deep charcoal-black
      gradD.addColorStop(1, '#021313');   // deep teal-black
      ctx.fillStyle = gradD;
    }
    ctx.fillRect(0, 0, W, H);

    // --- STEP 5: Decorative borders ---
    ctx.strokeStyle = isLight ? 'rgba(5, 150, 105, 0.3)' : 'rgba(16, 185, 129, 0.3)';
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, W - 80, H - 80);

    ctx.strokeStyle = isLight ? 'rgba(5, 150, 105, 0.3)' : 'rgba(16, 185, 129, 0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(55, 55, W - 110, H - 110);

    // --- STEP 6: Baca logo + subtitle ---
    ctx.font = 'bold 28px "Poppins", sans-serif';
    ctx.fillStyle = isLight ? '#008956' : '#008956';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Baca', W / 2, 80);

    ctx.font = '16px "Poppins", sans-serif';
    ctx.fillStyle = isLight ? '#52655F' : '#A19F91';
    ctx.fillText('Read the Quran', W / 2, 115);

    // --- STEP 7: Arabic text ---
    ctx.font = arabicFontSize + 'px "Amiri Quran", "Amiri", "Noto Naskh Arabic", "Scheherazade New", serif';
    ctx.fillStyle = isLight ? '#0B1C17' : '#F5F2E3';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = 'rtl';

    var arabicY = topPadding;
    for (var i = 0; i < arabicLines.length; i++) {
      ctx.fillText(arabicLines[i], W / 2, arabicY + i * arabicLineHeight);
    }
    var arabicBottom = arabicY + arabicLines.length * arabicLineHeight;

    ctx.direction = 'ltr';

    // --- STEP 8: Transliteration ---
    if (translit) {
      ctx.font = 'italic 24px "Poppins", sans-serif';
      ctx.fillStyle = isLight ? '#52655F' : '#A19F91';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var translitY = arabicBottom + translitGapFromArabic;
      for (var j = 0; j < translitLines.length; j++) {
        ctx.fillText(translitLines[j], W / 2, translitY + j * translitLineHeight);
      }
    }

    // --- STEP 9: Translation ---
    if (translation) {
      ctx.font = '20px "Poppins", sans-serif';
      ctx.fillStyle = isLight ? '#0B1C17' : '#F5F2E3';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var transY = arabicBottom + translitGapFromArabic +
        (translit ? translitLines.length * translitLineHeight + translitGapToTranslation : 60);
      for (var k = 0; k < transLines.length; k++) {
        ctx.fillText(transLines[k], W / 2, transY + k * transLineHeight);
      }
    }

    // --- STEP 10: Reference + reciter at the bottom ---
    ctx.font = 'bold 22px "Poppins", sans-serif';
    ctx.fillStyle = isLight ? '#008956' : '#008956';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(ref, W / 2, H - 70);

    if (reciter) {
      ctx.font = '16px "Poppins", sans-serif';
      ctx.fillStyle = isLight ? '#52655F' : '#A19F91';
      ctx.fillText('Recited by ' + reciter, W / 2, H - 40);
    }
  }

  // Simple word-wrap for canvas text
  function wrapText(ctx, text, maxWidth) {
    var words = text.split(/\s+/);
    var lines = [];
    var currentLine = '';
    for (var i = 0; i < words.length; i++) {
      var testLine = currentLine ? currentLine + ' ' + words[i] : words[i];
      var metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
  }

  // === MAIN: Create ayah video ===
  // v34: completely rewritten to produce WhatsApp-compatible MP4.
  //
  // WhatsApp does NOT support WebM/Opus audio. It needs MP4 with H.264
  // video + AAC audio. Three strategies, tried in order:
  //
  //   1. MediaRecorder with video/mp4 (Chrome 126+, Safari 14+)
  //      → produces MP4 directly, best option
  //
  //   2. WebCodecs API + mp4-muxer (Chrome 94+ without MP4 MediaRecorder)
  //      → encodes H.264 frames from canvas + AAC audio from decoded blob,
  //        muxes into MP4 using the mp4-muxer library (loaded from CDN)
  //
  //   3. WebM fallback (Firefox, old browsers)
  //      → produces WebM with Opus audio, warns user that WhatsApp may
  //        not play the audio

  function createAyahVideo(opts) {
    return new Promise(function (resolve, reject) {
      var surahNum = opts.surahNum || 1;
      var ayahNum = opts.ayahNum || 1;
      var reciterId = opts.reciterId || 'mishari';
      var reciterName = opts.reciterName || 'Mishary Alafasy';
      var surahName = opts.surahName || 'Surah';
      var reference = opts.reference || (surahName + ' ' + surahNum + ':' + ayahNum);

      if (typeof MediaRecorder === 'undefined' && typeof VideoEncoder === 'undefined') {
        showToast('Video recording is not supported in this browser.');
        resolve({ success: false, error: 'Not supported' });
        return;
      }

      var audioUrl = getAyahAudioUrl(surahNum, ayahNum, reciterId);
      showToast('Loading audio...');

      fetch(audioUrl)
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.blob();
        })
        .then(function (audioBlob) {
          // v34: check which strategy to use

          // Strategy 1: MediaRecorder with MP4 (Chrome 126+, Safari)
          var mp4Mime = null;
          var mp4Candidates = [
            'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
            'video/mp4;codecs=avc1.4D401E,mp4a.40.2',
            'video/mp4;codecs=avc1.640028,mp4a.40.2',
            'video/mp4;codecs=avc1,mp4a.40.2',
            'video/mp4'
          ];
          if (typeof MediaRecorder !== 'undefined') {
            for (var i = 0; i < mp4Candidates.length; i++) {
              if (MediaRecorder.isTypeSupported(mp4Candidates[i])) {
                mp4Mime = mp4Candidates[i];
                break;
              }
            }
          }

          if (mp4Mime) {
            // Strategy 1: MediaRecorder MP4 (native, best quality)
            recordWithMediaRecorder(audioBlob, opts, mp4Mime, 'mp4', surahName, ayahNum, reciterName, reference, resolve);
          } else if (typeof VideoEncoder !== 'undefined' && typeof AudioEncoder !== 'undefined') {
            // Strategy 2: WebCodecs + mp4-muxer (Chrome 94+)
            showToast('Creating MP4 video...');
            createMP4WithWebCodecs(audioBlob, opts, surahName, ayahNum, reciterName, reference, resolve);
          } else {
            // Strategy 3: WebM fallback
            var webmMime = null;
            var webmCandidates = [
              'video/webm;codecs=vp8,opus',
              'video/webm;codecs=vp9,opus',
              'video/webm'
            ];
            if (typeof MediaRecorder !== 'undefined') {
              for (var w = 0; w < webmCandidates.length; w++) {
                if (MediaRecorder.isTypeSupported(webmCandidates[w])) {
                  webmMime = webmCandidates[w];
                  break;
                }
              }
            }
            if (webmMime) {
              showToast('Creating WebM video (WhatsApp may not play audio)...');
              recordWithMediaRecorder(audioBlob, opts, webmMime, 'webm', surahName, ayahNum, reciterName, reference, resolve);
            } else {
              showToast('Video recording is not supported in this browser.');
              resolve({ success: false, error: 'No supported format' });
            }
          }
        })
        .catch(function (err) {
          console.error('Audio fetch failed:', err);
          showToast('Could not load audio for this verse. Try another reciter.');
          resolve({ success: false, error: 'Audio fetch failed: ' + err.message });
        });
    });
  }

  // === Strategy 1 & 3: MediaRecorder (MP4 or WebM) ===
  function recordWithMediaRecorder(audioBlob, opts, mimeType, fileExtension, surahName, ayahNum, reciterName, reference, resolve) {
    var blobUrl = URL.createObjectURL(audioBlob);
    var audio = new Audio();
    audio.src = blobUrl;

    audio.addEventListener('error', function () {
      showToast('Could not load audio for this verse.');
      URL.revokeObjectURL(blobUrl);
      resolve({ success: false, error: 'Audio load failed' });
    });

    audio.addEventListener('loadedmetadata', function () {
      try {
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext('2d');
        renderAyahToCanvas(canvas, ctx, opts);

        var canvasStream = canvas.captureStream(30);
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        var audioCtx = new AudioCtx();
        var sourceNode = audioCtx.createMediaElementSource(audio);
        var destNode = audioCtx.createMediaStreamDestination();
        sourceNode.connect(destNode);
        // v33: do NOT connect to speakers - silent capture

        var combinedStream = new MediaStream();
        canvasStream.getVideoTracks().forEach(function (t) { combinedStream.addTrack(t); });
        destNode.stream.getAudioTracks().forEach(function (t) { combinedStream.addTrack(t); });

        var recorder = new MediaRecorder(combinedStream, {
          mimeType: mimeType,
          videoBitsPerSecond: 2500000,
          audioBitsPerSecond: 128000
        });
        var chunks = [];

        recorder.addEventListener('dataavailable', function (e) {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        });

        recorder.addEventListener('stop', function () {
          var contentType = fileExtension === 'mp4' ? 'video/mp4' : 'video/webm';
          var videoBlob = new Blob(chunks, { type: contentType });
          var filename = sanitizeFilename(surahName + ' - Ayah ' + ayahNum + ' - ' + reciterName) + '.' + fileExtension;

          if (fileExtension === 'mp4') {
            showToast('Video saved: ' + surahName + ' Ayah ' + ayahNum);
          } else {
            showToast('Video saved (WebM - WhatsApp may not play audio)');
          }

          finishVideoDownload(videoBlob, filename, reference, surahName, ayahNum, reciterName, resolve);
          URL.revokeObjectURL(blobUrl);
          audioCtx.close();
        });

        showToast('Creating video (audio captured silently)...');
        recorder.start();
        audio.play().catch(function (err) {
          console.error('Audio play failed:', err);
          showToast('Could not process audio.');
          if (recorder.state !== 'inactive') recorder.stop();
        });

        audio.addEventListener('ended', function () {
          if (recorder.state !== 'inactive') recorder.stop();
        });

        setTimeout(function () {
          if (recorder.state !== 'inactive') recorder.stop();
        }, 5 * 60 * 1000);

      } catch (err) {
        console.error('Video creation failed:', err);
        showToast('Video creation failed: ' + (err.message || 'unknown error'));
        URL.revokeObjectURL(blobUrl);
        resolve({ success: false, error: err.message });
      }
    });
  }

  // === Strategy 2: WebCodecs + mp4-muxer (produces proper MP4 for WhatsApp) ===
  function createMP4WithWebCodecs(audioBlob, opts, surahName, ayahNum, reciterName, reference, resolve) {
    // Load mp4-muxer from CDN
    var muxerScript = document.querySelector('script[src*="mp4-muxer"]');
    var loadPromise = Promise.resolve();

    if (!muxerScript && !window.mp4Muxer) {
      loadPromise = new Promise(function (loadResolve, loadReject) {
        var s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.min.js';
        s.onload = loadResolve;
        s.onerror = function () { loadReject(new Error('Failed to load mp4-muxer library')); };
        document.head.appendChild(s);
      });
    }

    loadPromise.then(function () {
      // Set up canvas
      var canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d');
      renderAyahToCanvas(canvas, ctx, opts);

      // Decode the audio to get raw samples + duration
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      var audioCtx = new AudioCtx();

      audioBlob.arrayBuffer().then(function (arrayBuffer) {
        return audioCtx.decodeAudioData(arrayBuffer);
      }).then(function (audioBuffer) {
        var sampleRate = audioBuffer.sampleRate;
        var durationSec = audioBuffer.duration;
        var fps = 30;
        var totalFrames = Math.ceil(durationSec * fps);

        // Set up mp4-muxer
        var Muxer = window.mp4Muxer.Muxer;
        var ArrayBufferTarget = window.mp4Muxer.ArrayBufferTarget;

        // ✅ FIX: Use the dynamic canvas dimensions
        var muxer = new Muxer({
          target: new ArrayBufferTarget(),
          video: {
            codec: 'avc',
            width: canvas.width,   // Use canvas.width
            height: canvas.height  // Use canvas.height
          },
          audio: {
            codec: 'aac',
            sampleRate: sampleRate,
            numberOfChannels: 1
          },
          fastStart: 'in-memory'
        });

        // Set up VideoEncoder (H.264)
        var videoEncoder = new VideoEncoder({
          output: function (chunk, meta) { muxer.addVideoChunk(chunk, meta); },
          error: function (e) { console.error('VideoEncoder error:', e); }
        });

        // FIX: Use the dynamic canvas dimensions
        videoEncoder.configure({
          codec: 'avc1.42E01E',
          width: canvas.width,   // Use canvas.width
          height: canvas.height, // Use canvas.height
          bitrate: 2500000,
          framerate: fps
        });

        // Set up AudioEncoder (AAC)
        var audioEncoder = new AudioEncoder({
          output: function (chunk, meta) { muxer.addAudioChunk(chunk, meta); },
          error: function (e) { console.error('AudioEncoder error:', e); }
        });
        audioEncoder.configure({
          codec: 'mp4a.40.2',
          numberOfChannels: 1,
          sampleRate: sampleRate,
          bitrate: 128000
        });

        // Encode audio: create AudioData from the decoded buffer
        var audioData = new AudioData({
          format: 'f32-planar',
          sampleRate: sampleRate,
          numberOfFrames: audioBuffer.length,
          numberOfChannels: 1,
          timestamp: 0,
          data: audioBuffer.getChannelData(0)
        });
        audioEncoder.encode(audioData);
        audioData.close();

        // Encode video frames one at a time
        showToast('Encoding video frames (0/' + totalFrames + ')...');

        function encodeFrame(frameIdx) {
          if (frameIdx >= totalFrames) {
            // All frames encoded - flush and finalize
            showToast('Finalizing video...');

            var flushVideo = videoEncoder.flush();
            var flushAudio = audioEncoder.flush();

            Promise.all([flushVideo, flushAudio]).then(function () {
              videoEncoder.close();
              audioEncoder.close();
              muxer.finalize();

              var mp4Buffer = muxer.target.buffer;
              var videoBlob = new Blob([mp4Buffer], { type: 'video/mp4' });
              var filename = sanitizeFilename(surahName + ' - Ayah ' + ayahNum + ' - ' + reciterName) + '.mp4';

              showToast('Video saved: ' + surahName + ' Ayah ' + ayahNum);
              finishVideoDownload(videoBlob, filename, reference, surahName, ayahNum, reciterName, resolve);
              audioCtx.close();
            }).catch(function (err) {
              console.error('Flush failed:', err);
              showToast('Video encoding failed.');
              resolve({ success: false, error: err.message });
              audioCtx.close();
            });
            return;
          }

          // Update progress every 30 frames (once per second)
          if (frameIdx % 30 === 0 && frameIdx > 0) {
            showToast('Encoding video (' + Math.round(frameIdx / totalFrames * 100) + '%)...');
          }

          var timestamp = Math.round(frameIdx * 1000000 / fps); // microseconds
          var frame = new VideoFrame(canvas, { timestamp: timestamp });
          videoEncoder.encode(frame, { keyFrame: frameIdx % 60 === 0 });
          frame.close();

          // Process next frame on next tick to avoid blocking UI
          // Encode in batches of 5, then yield
          if (frameIdx % 5 === 4) {
            setTimeout(function () { encodeFrame(frameIdx + 1); }, 0);
          } else {
            encodeFrame(frameIdx + 1);
          }
        }

        encodeFrame(0);

      }).catch(function (err) {
        console.error('Audio decode failed:', err);
        showToast('Could not decode audio. Try another reciter.');
        resolve({ success: false, error: err.message });
        audioCtx.close();
      });
    }).catch(function (err) {
      console.error('mp4-muxer load failed:', err);
      // Fall back to WebM if mp4-muxer can't load
      showToast('Falling back to WebM...');
      var webmMime = 'video/webm;codecs=vp8,opus';
      if (typeof MediaRecorder !== 'undefined' && !MediaRecorder.isTypeSupported(webmMime)) {
        webmMime = 'video/webm';
      }
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(webmMime)) {
        recordWithMediaRecorder(audioBlob, opts, webmMime, 'webm', surahName, ayahNum, reciterName, reference, resolve);
      } else {
        showToast('Video recording is not supported.');
        resolve({ success: false, error: 'No supported format' });
      }
    });
  }

  // === Shared: finish download + native share ===
  function finishVideoDownload(videoBlob, filename, reference, surahName, ayahNum, reciterName, resolve) {
    var dlUrl = URL.createObjectURL(videoBlob);
    var a = document.createElement('a');
    a.href = dlUrl;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(dlUrl);
    }, 1000);

    // Also offer native share if available (mobile)
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [new File([videoBlob], filename, { type: videoBlob.type })] })) {
      setTimeout(function () {
        navigator.share({
          title: 'Baca - ' + reference,
          text: surahName + ' Ayah ' + ayahNum + ' (recited by ' + reciterName + ')',
          files: [new File([videoBlob], filename, { type: videoBlob.type })]
        }).catch(function () { /* user cancelled share */ });
      }, 500);
    }

    resolve({ success: true, blob: videoBlob, url: dlUrl, filename: filename });
  }

  // Expose public API
  window.BacaVideoShare.createAyahVideo = createAyahVideo;
})();
