/* =========================================================================
   Baca - Hero Three.js Animation
   Vanilla JS, no modules, no build step. Loads Three from a CDN.

   WHAT IT RENDERS
   - 90 emerald points drifting in a cylindrical volume (the "starfield")
   - Two thin torus rings (one emerald, one amber) rotating slowly
   - Additive blending for a soft glow effect
   - Color swaps automatically when the page theme changes
   - Falls back to a static CSS gradient if WebGL is unavailable

   HOW TO USE
   1. Add a <div id="hero-canvas"></div> as the FIRST child of your .hero
      section (see README for the exact HTML).
   2. Add the script tags at the bottom of the page (before </body>):
         <script src="https://unpkg.com/three@0.160.0/build/three.min.js"></script>
         <script src="/js/baca-hero-three.js"></script>
   3. Initialize:
         <script>
           BacaHero.init({ container: '#hero-canvas' });
         </script>

   The script is a single global object: `window.BacaHero`.
   It exposes:
     - init(opts?)      → start the scene (returns the instance)
     - dispose()        → clean up (removes canvas, cancels RAF, removes listeners)
   ========================================================================= */

(function () {
  "use strict";

  var BacaHero = {
    instance: null,

    init: function (opts) {
      if (this.instance) {
        console.warn("[BacaHero] already initialized - call dispose() first.");
        return this.instance;
      }
      if (typeof THREE === "undefined") {
        console.warn("[BacaHero] Three.js not loaded - falling back to CSS gradient.");
        this._applyFallback(opts && opts.container);
        return null;
      }
      this.instance = new HeroScene(opts || {});
      return this.instance;
    },

    dispose: function () {
      if (this.instance) {
        this.instance.dispose();
        this.instance = null;
      }
    },

    _applyFallback: function (selector) {
      var el = selector ? document.querySelector(selector) : null;
      if (!el) return;
      el.style.background =
        "radial-gradient(60% 50% at 8% 6%, color-mix(in oklch, var(--emerald-grad-1) 16%, transparent) 0, transparent 60%)," +
        "radial-gradient(40% 50% at 95% 18%, color-mix(in oklch, var(--amber-grad-1) 12%, transparent) 0, transparent 55%)";
    },
  };

  // ---------------------------------------------------------------------
  // HeroScene - internal class. Not exported.
  // ---------------------------------------------------------------------
  function HeroScene(opts) {
    this.container = (opts.container && document.querySelector(opts.container)) ||
      document.getElementById("hero-canvas");
    if (!this.container) {
      console.warn("[BacaHero] no container element found.");
      return;
    }

    this.isDark = this._detectDark();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.starField = null;
    this.ring1 = null;
    this.ring2 = null;
    this.clock = null;
    this.rafId = null;
    this._onResize = this._resize.bind(this);
    this._onTheme = this._onThemeChange.bind(this);

    this._setup();
    this._build();
    this._animate();

    window.addEventListener("resize", this._onResize, { passive: true });

    // Watch for theme changes (works with next-themes, data-theme attr,
    // or a .dark class on <html>).
    if (typeof MutationObserver !== "undefined") {
      this.observer = new MutationObserver(this._onTheme);
      this.observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "data-theme"],
      });
    }
  }

  HeroScene.prototype._detectDark = function () {
    var html = document.documentElement;
    if (html.getAttribute("data-theme") === "dark") return true;
    if (html.getAttribute("data-theme") === "light") return false;
    return html.classList.contains("dark");
  };

  HeroScene.prototype._setup = function () {
    var w = this.container.clientWidth || window.innerWidth;
    var h = this.container.clientHeight || 360;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
    this.camera.position.set(0, 0, 6);

    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.setSize(w, h);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.domElement.style.position = "absolute";
    this.renderer.domElement.style.inset = "0";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.pointerEvents = "none";
    this.container.appendChild(this.renderer.domElement);

    this.clock = new THREE.Clock();
  };

  HeroScene.prototype._build = function () {
    var colors = this._colors();

    // Starfield - 90 points in a cylindrical volume
    var count = 90;
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      var r = 3 + Math.random() * 9;
      var theta = Math.random() * Math.PI * 2;
      var y = (Math.random() - 0.5) * 7;
      positions[i * 3 + 0] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r - 4;
    }

    var starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    var starMat = new THREE.PointsMaterial({
      size: 0.08,
      color: new THREE.Color(colors.emerald),
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.starField = new THREE.Points(starGeo, starMat);
    this.starField.position.set(0, 0, -2);
    this.scene.add(this.starField);

    // Ring 1 - emerald, rotates with the starfield
    var ring1Geo = new THREE.TorusGeometry(3.6, 0.012, 16, 220);
    var ring1Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colors.amber),
      transparent: true,
      opacity: 0.45,
    });
    this.ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    this.ring1.position.copy(this.starField.position);
    this.scene.add(this.ring1);

    // Ring 2 - emerald, tilted, slow counter-rotation
    var ring2Geo = new THREE.TorusGeometry(5.2, 0.008, 16, 220);
    var ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colors.emerald),
      transparent: true,
      opacity: 0.3,
    });
    this.ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    this.ring2.position.copy(this.starField.position);
    this.ring2.rotation.x = Math.PI / 2;
    this.scene.add(this.ring2);

    // v40: Floating Arabic words - CSS-based overlay
    this._buildFloatingWords();
  };

  // v40: Floating words that drift across the hero section
  HeroScene.prototype._buildFloatingWords = function () {
    if (!this.container) return;
    var words = [
      { text: "\u0627\u0642\u0631\u0623", lang: "ar", size: "1.8rem" },
      { text: "\u0643\u062a\u0627\u0628\u0643", lang: "ar", size: "1.5rem" },
      { text: "\u0627\u0644\u0631\u062d\u0645\u0646", lang: "ar", size: "1.6rem" },
      { text: "\u0627\u0644\u0631\u062d\u064a\u0645", lang: "ar", size: "1.4rem" },
      { text: "\u0627\u0644\u0644\u0647", lang: "ar", size: "2rem" },
      { text: "\u0628\u0633\u0645", lang: "ar", size: "1.3rem" },
      { text: "Read", lang: "en", size: "1.2rem" },
      { text: "Reflect", lang: "en", size: "1rem" },
      { text: "Grow", lang: "en", size: "0.9rem" },
    ];

    this.floatingWords = [];
    var styles = getComputedStyle(document.documentElement);
    var emeraldColor = styles.getPropertyValue("--emerald-grad-1").trim() || "#008956";
    var amberColor = styles.getPropertyValue("--amber-grad-1").trim() || "#ECAB00";

    for (var i = 0; i < words.length; i++) {
      var el = document.createElement("div");
      el.textContent = words[i].text;
      el.style.cssText =
        "position:absolute;" +
        "font-family:" + (words[i].lang === "ar" ? '"Amiri","Noto Naskh Arabic",serif' : '"Poppins",sans-serif') + ";" +
        "font-size:" + words[i].size + ";" +
        "font-weight:600;" +
        "color:" + (i % 2 === 0 ? emeraldColor : amberColor) + ";" +
        "opacity:0;" +
        "pointer-events:none;" +
        "z-index:1;" +
        "white-space:nowrap;" +
        "text-shadow:0 0 20px " + (i % 2 === 0 ? "rgba(0,137,86,0.3)" : "rgba(236,171,0,0.3)") + ";" +
        "direction:" + (words[i].lang === "ar" ? "rtl" : "ltr") + ";" +
        "transition:opacity 1.5s ease, transform 12s linear;";
      this.container.appendChild(el);
      this.floatingWords.push({ el: el, delay: i * 1500, duration: 10000 + Math.random() * 5000 });
    }

    var self = this;
    this.floatingWords.forEach(function (fw, idx) {
      setTimeout(function () { self._animateWord(fw, self); }, fw.delay);
    });
  };

  HeroScene.prototype._animateWord = function (fw, self) {
    if (!self.container || !self.floatingWords) return;
    var containerW = self.container.clientWidth || window.innerWidth;
    var containerH = self.container.clientHeight || 360;

    var side = Math.floor(Math.random() * 4);
    var startX, startY, endX, endY;
    if (side === 0) { startX = -10; startY = Math.random() * containerH; endX = containerW + 10; endY = Math.random() * containerH; }
    else if (side === 1) { startX = containerW + 10; startY = Math.random() * containerH; endX = -10; endY = Math.random() * containerH; }
    else if (side === 2) { startX = Math.random() * containerW; startY = -10; endX = Math.random() * containerW; endY = containerH + 10; }
    else { startX = Math.random() * containerW; startY = containerH + 10; endX = Math.random() * containerW; endY = -10; }

    fw.el.style.left = startX + "px";
    fw.el.style.top = startY + "px";
    fw.el.style.opacity = "0";
    fw.el.style.transform = "scale(0.8)";
    void fw.el.offsetWidth;

    fw.el.style.transition = "opacity 1.5s ease, transform " + fw.duration + "ms linear, left " + fw.duration + "ms linear, top " + fw.duration + "ms linear";
    fw.el.style.opacity = "0.4";
    fw.el.style.transform = "scale(1)";
    fw.el.style.left = endX + "px";
    fw.el.style.top = endY + "px";

    setTimeout(function () { if (fw.el) fw.el.style.opacity = "0"; }, fw.duration - 1500);
    setTimeout(function () {
      if (self.container && self.floatingWords) {
        fw.duration = 10000 + Math.random() * 5000;
        self._animateWord(fw, self);
      }
    }, fw.duration + 2000 + Math.random() * 3000);
  };

  HeroScene.prototype._colors = function () {
    // Pull from CSS variables so the scene always matches the page theme.
    var styles = getComputedStyle(document.documentElement);
    var emerald = styles.getPropertyValue("--emerald-grad-1").trim() || "#00B477";
    var amber = styles.getPropertyValue("--amber-grad-1").trim() || "#ECAB00";
    // OKLCH strings need to be converted to a hex/rgb THREE.Color can parse.
    // THREE.Color understands CSS color strings via setStyle() in newer versions,
    // but for max compatibility we let the browser resolve it through a temp element.
    return {
      emerald: this._resolveColor(emerald),
      amber: this._resolveColor(amber),
    };
  };

  HeroScene.prototype._resolveColor = function (str) {
    // Use the browser to resolve oklch()/rgb()/hex to a hex string THREE can parse.
    var probe = document.createElement("span");
    probe.style.color = str;
    probe.style.display = "none";
    document.body.appendChild(probe);
    var resolved = getComputedStyle(probe).color; // "rgb(r, g, b)" or "rgba(...)"
    document.body.removeChild(probe);
    return resolved;
  };

  HeroScene.prototype._animate = function () {
    var self = this;
    var tick = function () {
      self.rafId = requestAnimationFrame(tick);
      if (!self.clock || !self.renderer) return;
      var t = self.clock.getElapsedTime();
      if (self.starField) {
        self.starField.rotation.y = t * 0.04;
        self.starField.rotation.x = Math.sin(t * 0.07) * 0.08;
      }
      if (self.ring1) {
        self.ring1.rotation.z = t * 0.05;
        self.ring1.rotation.x = Math.PI / 2 + Math.sin(t * 0.1) * 0.12;
      }
      if (self.ring2) {
        self.ring2.rotation.z = -t * 0.03;
      }
      self.renderer.render(self.scene, self.camera);
    };
    tick();
  };

  HeroScene.prototype._resize = function () {
    if (!this.renderer || !this.camera || !this.container) return;
    var w = this.container.clientWidth || window.innerWidth;
    var h = this.container.clientHeight || 360;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  HeroScene.prototype._onThemeChange = function () {
    var nowDark = this._detectDark();
    if (nowDark === this.isDark) return; // no actual change
    this.isDark = nowDark;
    var colors = this._colors();
    if (this.starField) this.starField.material.color.set(colors.emerald);
    if (this.ring1) this.ring1.material.color.set(colors.amber);
    if (this.ring2) this.ring2.material.color.set(colors.emerald);
  };

  HeroScene.prototype.dispose = function () {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    window.removeEventListener("resize", this._onResize);
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    // v40: clean up floating words
    if (this.floatingWords) {
      this.floatingWords.forEach(function (fw) {
        if (fw.el && fw.el.parentNode) fw.el.parentNode.removeChild(fw.el);
      });
      this.floatingWords = null;
    }
    if (this.scene) {
      this.scene.traverse(function (obj) {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
    }
    if (this.renderer) {
      if (this.renderer.domElement && this.renderer.domElement.parentNode) {
        this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      }
      this.renderer.dispose();
    }
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.starField = null;
    this.ring1 = null;
    this.ring2 = null;
    this.clock = null;
  };

  // Expose globally
  window.BacaHero = BacaHero;
})();
