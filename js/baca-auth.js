/* baca-auth.js - Authentication module for Baca using Supabase
 *
 * v42: Adds sign-in / sign-up functionality for the leaderboard feature.
 * Uses Supabase free tier (https://supabase.com) for:
 *   - Email/password authentication
 *   - User profile storage (display name)
 *   - Leaderboard data (reading stats per user per day)
 *
 * Public API:
 *   BacaAuth.init()                    - initialize the module
 *   BacaAuth.signUp(email, password, displayName) - register new user
 *   BacaAuth.signIn(email, password)   - login existing user
 *   BacaAuth.signOut()                 - logout
 *   BacaAuth.getUser()                 - get current user (or null)
 *   BacaAuth.getDisplayName()          - get display name (or null)
 *   BacaAuth.onAuthChange(callback)    - listen for auth state changes
 */

(function () {
  'use strict';

  window.BacaAuth = window.BacaAuth || {};

  // ================================================================
  // CONFIG - Replace these with your Supabase project credentials
  // ================================================================
  var SUPABASE_URL = 'https://ffawpmajrwluttbmguer.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_wHsf7DXsSjli5kJ1HOi9jw_Uj-wEdMr';

  var isConfigured = SUPABASE_URL.indexOf('YOUR_PROJECT_REF') === -1;
  var supabaseClient = null;
  var currentUser = null;
  var currentDisplayName = null;
  var authListeners = [];

  // ================================================================
  // INIT
  // ================================================================

  function init() {
    if (!isConfigured) {
      console.warn('[BacaAuth] Supabase not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in baca-auth.js. Leaderboard features will be hidden until configured.');
      return;
    }

    // Load Supabase JS client from CDN
    if (typeof window.supabase === 'undefined') {
      var script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      script.onload = function () {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        initAuthListener();
      };
      script.onerror = function () {
        console.error('[BacaAuth] Failed to load Supabase JS client from CDN');
      };
      document.head.appendChild(script);
    } else {
      supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      initAuthListener();
    }
  }

  function initAuthListener() {
    // Check current session
    supabaseClient.auth.getSession().then(function (_a) {
      var data = _a.data;
      var session = data.session;
      if (session && session.user) {
        currentUser = session.user;
        fetchDisplayName();
      }
      notifyListeners();
    });

    // Listen for auth changes
    supabaseClient.auth.onAuthStateChange(function (event, session) {
      if (session && session.user) {
        currentUser = session.user;
        fetchDisplayName();
      } else {
        currentUser = null;
        currentDisplayName = null;
      }
      notifyListeners();
    });
  }

  function fetchDisplayName() {
    if (!supabaseClient || !currentUser) return;
    supabaseClient
      .from('profiles')
      .select('display_name')
      .eq('id', currentUser.id)
      .single()
      .then(function (_a) {
        var data = _a.data;
        var error = _a.error;
        if (data && data.display_name) {
          currentDisplayName = data.display_name;
        }
        notifyListeners();
      });
  }

  function notifyListeners() {
    authListeners.forEach(function (cb) {
      try { cb(currentUser, currentDisplayName); } catch (e) { /* ignore */ }
    });
  }

  // ================================================================
  // SIGN UP
  // ================================================================

  function signUp(email, password, displayName) {
    if (!supabaseClient) return Promise.reject(new Error('Supabase not initialized'));
    
    return supabaseClient.auth.signUp({
      email: email,
      password: password,
      options: {
        data: { display_name: displayName }
      }
    }).then(function (_a) {
      var data = _a.data;
      var error = _a.error;
      if (error) throw error;
      
      // If email confirmation is required, data.user exists but no session
      if (data.user && !data.session) {
        return { needsConfirmation: true, user: data.user };
      }
      
      // If session is created immediately, insert profile
      if (data.session && data.user) {
        return supabaseClient
          .from('profiles')
          .insert({ id: data.user.id, display_name: displayName, email: email })
          .then(function () {
            return { needsConfirmation: false, user: data.user };
          });
      }
      
      return { needsConfirmation: false, user: data.user };
    });
  }

  // ================================================================
  // SIGN IN
  // ================================================================

  function signIn(email, password) {
    if (!supabaseClient) return Promise.reject(new Error('Supabase not initialized'));
    
    return supabaseClient.auth.signInWithPassword({
      email: email,
      password: password
    }).then(function (_a) {
      var data = _a.data;
      var error = _a.error;
      if (error) throw error;
      return data.user;
    });
  }

  // ================================================================
  // SIGN OUT
  // ================================================================

  function signOut() {
    if (!supabaseClient) return Promise.resolve();
    return supabaseClient.auth.signOut().then(function () {
      currentUser = null;
      currentDisplayName = null;
      notifyListeners();
    });
  }

  // ================================================================
  // GETTERS
  // ================================================================

  function getUser() {
    return currentUser;
  }

  function getDisplayName() {
    return currentDisplayName;
  }

  function isLoggedIn() {
    return !!currentUser;
  }

  function isReady() {
    return isConfigured && !!supabaseClient;
  }

  function onAuthChange(callback) {
    authListeners.push(callback);
    // Immediately call with current state
    try { callback(currentUser, currentDisplayName); } catch (e) { /* ignore */ }
  }

  // ================================================================
  // LEADERBOARD DATA SYNC
  // Pushes the user's reading stats to Supabase for the leaderboard
  // ================================================================

  function syncReadingStats(stats) {
    if (!supabaseClient || !currentUser) return Promise.resolve();
    
    var today = new Date().toISOString().split('T')[0];
    
    return supabaseClient
      .from('leaderboard')
      .upsert({
        user_id: currentUser.id,
        display_name: currentDisplayName || 'Anonymous',
        date: today,
        pages_today: stats.todayPages || 0,
        reading_seconds_today: stats.todayReadingSeconds || 0,
        total_pages: stats.pagesRead || 0,
        total_reading_seconds: stats.readingTime || 0,
        streak: stats.streak || 0,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,date' })
      .then(function () { /* success */ })
      .catch(function (err) { console.warn('[BacaAuth] Failed to sync reading stats:', err); });
  }

  function getLeaderboard(period) {
    if (!supabaseClient) return Promise.resolve([]);
    
    var query = supabaseClient
      .from('leaderboard')
      .select('display_name, pages_today, reading_seconds_today, total_pages, total_reading_seconds, streak, date')
      .order('reading_seconds_today', { ascending: false })
      .limit(50);
    
    if (period === 'today') {
      var today = new Date().toISOString().split('T')[0];
      query = query.eq('date', today);
    } else if (period === 'week') {
      var weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      query = query.gte('date', weekAgo.toISOString().split('T')[0]);
    }
    
    return query.then(function (_a) {
      var data = _a.data;
      var error = _a.error;
      if (error) { console.warn('[BacaAuth] Leaderboard query error:', error); return []; }
      return data || [];
    });
  }

  // ================================================================
  // AI BOTS - simulated leaderboard entries when real users < 30
  // Stats are STABLE PER DAY: same names show the same page/time/streak
  // numbers for the whole calendar day, so a refresh doesn't suddenly
  // make "Ahmed" jump from 21p to 4p. A new day rolls new numbers.
  // ================================================================

  var AI_BOT_NAMES = [
    'Ahmed', 'Fatima', 'Yusuf', 'Aisha', 'Omar', 'Khadija', 'Ali', 'Zainab',
    'Ibrahim', 'Maryam', 'Abdullah', 'Hafsa', 'Bilal', 'Safiya', 'Khalid',
    'Ruqayyah', 'Musab', 'Asma', 'Anas', 'Sumayya', 'Saad', 'Aaminah',
    'Hassan', 'Hussein', 'Umm Kulthum', 'Tariq', 'Nusaybah', 'Dawud',
    'Sumayd', 'Ubayd'
  ];

  // Tiny seeded PRNG (mulberry32) - deterministic from an integer seed.
  // Same seed => same sequence of "random" numbers, so the leaderboard
  // looks identical across refreshes for a given day.
  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Build a stable integer seed from a date string (YYYY-MM-DD).
  function dateSeed(dateStr) {
    var h = 0;
    for (var i = 0; i < dateStr.length; i++) {
      h = (Math.imul(h, 31) + dateStr.charCodeAt(i)) | 0;
    }
    return h;
  }

  // Cache bots per day so we don't recompute on every tab switch.
  var aiBotsCache = { date: null, bots: null };

  function generateAIBots() {
    var today = new Date().toISOString().split('T')[0];

    // Return cached if still the same day
    if (aiBotsCache.date === today && aiBotsCache.bots) {
      return aiBotsCache.bots;
    }

    // One PRNG seeded by today's date => whole board is stable for the day.
    var rng = mulberry32(dateSeed(today));
    var bots = [];

    for (var i = 0; i < 20; i++) {
      var name = AI_BOT_NAMES[i] || ('Reader ' + (i + 1));
      // 1-31 minutes of reading today (60..1860 seconds)
      var baseReading = Math.floor(rng() * 1800) + 60;
      // ~1 page per minute, minimum 1
      var pages = Math.max(1, Math.floor(baseReading / 60));
      // Streak 1-30 days
      var streak = Math.floor(rng() * 30) + 1;
      // Lifetime totals that grow with the bot
      var totalPages = pages + Math.floor(rng() * 200);
      var totalSeconds = baseReading + Math.floor(rng() * 36000);

      bots.push({
        display_name: name,
        pages_today: pages,
        reading_seconds_today: baseReading,
        total_pages: totalPages,
        total_reading_seconds: totalSeconds,
        streak: streak,
        date: today,
        is_bot: true
      });
    }

    // Sort by reading seconds (most reading = top)
    bots.sort(function (a, b) { return b.reading_seconds_today - a.reading_seconds_today; });

    aiBotsCache.date = today;
    aiBotsCache.bots = bots;
    return bots;
  }

  function getLeaderboardWithBots(period, realUserCount) {
    return getLeaderboard(period).then(function (realUsers) {
      // If we have 30+ real users, don't add bots
      if (realUserCount !== undefined && realUserCount >= 30) {
        return realUsers;
      }
      if (realUsers.length >= 30) {
        return realUsers;
      }
      
      // Merge real users + bots
      var bots = generateAIBots();
      var combined = realUsers.concat(bots);
      
      // Sort by reading seconds descending
      combined.sort(function (a, b) {
        return (b.reading_seconds_today || 0) - (a.reading_seconds_today || 0);
      });
      
      // Return top 50
      return combined.slice(0, 50);
    });
  }

  // ================================================================
  // EXPOSE PUBLIC API
  // ================================================================

  window.BacaAuth.init = init;
  window.BacaAuth.signUp = signUp;
  window.BacaAuth.signIn = signIn;
  window.BacaAuth.signOut = signOut;
  window.BacaAuth.getUser = getUser;
  window.BacaAuth.getDisplayName = getDisplayName;
  window.BacaAuth.isLoggedIn = isLoggedIn;
  window.BacaAuth.isReady = isReady;
  window.BacaAuth.onAuthChange = onAuthChange;
  window.BacaAuth.syncReadingStats = syncReadingStats;
  window.BacaAuth.getLeaderboard = getLeaderboard;
  window.BacaAuth.getLeaderboardWithBots = getLeaderboardWithBots;

  // Auto-init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
