/* baca-leaderboard.js - Leaderboard UI for Baca
 *
 * v42: Renders the leaderboard section on the home page.
 * Shows daily and weekly rankings of Baca readers.
 * Uses BacaAuth for real user data + AI bots when < 30 users.
 *
 * Public API:
 *   BacaLeaderboard.render()  - renders the leaderboard into #leaderboard-section
 *   BacaLeaderboard.refresh() - refreshes data from Supabase
 */

(function () {
  'use strict';

  window.BacaLeaderboard = window.BacaLeaderboard || {};

  var currentPeriod = 'today'; // 'today' or 'week'
  var leaderboardData = [];

  function formatTime(seconds) {
    if (!seconds || seconds < 1) return '0m';
    var m = Math.floor(seconds / 60);
    var h = Math.floor(m / 60);
    if (h > 0) return h + 'h ' + (m % 60) + 'm';
    return m + 'm';
  }

  function render() {
    var container = document.getElementById('leaderboard-section');
    if (!container) return;

    // Check if auth is configured
    if (!window.BacaAuth || !BacaAuth.isReady()) {
      container.innerHTML = '';
      container.style.display = 'none';
      return;
    }

    // Check if user is logged in
    if (!BacaAuth.isLoggedIn()) {
      renderSignedOutState(container);
      return;
    }

    renderSignedInState(container);
  }

  function renderSignedOutState(container) {
    container.style.display = 'block';
    container.innerHTML = '\
      <div class="leaderboard-card">\
        <div class="leaderboard-header">\
          <h2><i class="fa-solid fa-trophy"></i> Reading Leaderboard</h2>\
          <p>Compete with fellow Baca readers worldwide. Sign up to join the leaderboard.</p>\
        </div>\
        <div class="leaderboard-auth-prompt">\
          <div class="leaderboard-auth-icon"><i class="fa-solid fa-users"></i></div>\
          <h3>Join the Competition</h3>\
          <p>Sign in or create an account to see where you rank among Baca readers today and this week.</p>\
          <button class="leaderboard-auth-btn primary" id="lb-signup-btn">\
            <i class="fa-solid fa-user-plus"></i> Join Baca\
          </button>\
          <button class="leaderboard-auth-btn" id="lb-signin-btn">\
            <i class="fa-solid fa-right-to-bracket"></i> Sign In\
          </button>\
        </div>\
      </div>';

    // Wire buttons
    document.getElementById('lb-signup-btn')?.addEventListener('click', function () {
      showAuthModal('signup');
    });
    document.getElementById('lb-signin-btn')?.addEventListener('click', function () {
      showAuthModal('signin');
    });
  }

  function renderSignedInState(container) {
    container.style.display = 'block';
    var displayName = BacaAuth.getDisplayName() || 'Reader';
    var firstName = displayName.split(' ')[0];

    // Figure out where the reader should go.
    // mushaf.html reads localStorage("mushafPage") on load and jumps to it,
    // so we just need to detect whether they have a saved page.
    var savedPage = parseInt(localStorage.getItem('mushafPage') || '0', 10);
    var hasProgress = savedPage > 1; // page 1 == default/Al-Fatihah start

    var cta = hasProgress
      ? '<a class="leaderboard-cta" id="lb-continue-btn" href="mushaf.html">' +
          '<i class="fa-solid fa-bookmark"></i>' +
          '<span><strong>Continue Reading</strong>' +
          '<small>Page ' + savedPage + ' &mdash; pick up where you stopped</small></span>' +
          '<i class="fa-solid fa-arrow-right leaderboard-cta-arrow"></i>' +
        '</a>'
      : '<a class="leaderboard-cta" id="lb-start-btn" href="mushaf.html">' +
          '<i class="fa-solid fa-book-open"></i>' +
          '<span><strong>Start Reading</strong>' +
          '<small>Open the mushaf and begin your journey today</small></span>' +
          '<i class="fa-solid fa-arrow-right leaderboard-cta-arrow"></i>' +
        '</a>';

    container.innerHTML = '\
      <div class="leaderboard-card">\
        <div class="leaderboard-header">\
          <h2><i class="fa-solid fa-trophy"></i> Reading Leaderboard</h2>\
          <div class="leaderboard-tabs">\
            <button class="leaderboard-tab active" data-period="today">Today</button>\
            <button class="leaderboard-tab" data-period="week">This Week</button>\
          </div>\
        </div>\
        <div class="leaderboard-welcome">\
          <span class="leaderboard-welcome-avatar"><i class="fa-solid fa-user"></i></span>\
          <span class="leaderboard-welcome-text">\
            <strong>Welcome back, ' + escapeHtml(firstName) + '!</strong>\
            <small>Read today to climb the board</small>\
          </span>\
          <button class="leaderboard-signout-btn" id="lb-signout-btn" title="Sign out">\
            <i class="fa-solid fa-right-from-bracket"></i>\
          </button>\
        </div>\
        ' + cta + '\
        <div class="leaderboard-list" id="leaderboard-list">\
          <div class="leaderboard-loading">\
            <i class="fa-solid fa-spinner fa-spin"></i>\
            <p>Loading rankings...</p>\
          </div>\
        </div>\
      </div>';

    // Wire tabs
    container.querySelectorAll('.leaderboard-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        container.querySelectorAll('.leaderboard-tab').forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        currentPeriod = tab.dataset.period;
        refresh();
      });
    });

    // Wire signout
    document.getElementById('lb-signout-btn')?.addEventListener('click', function () {
      BacaAuth.signOut().then(function () {
        render();
      });
    });

    // Load data
    refresh();
  }

  function refresh() {
    var listEl = document.getElementById('leaderboard-list');
    if (!listEl) return;

    listEl.innerHTML = '<div class="leaderboard-loading"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading rankings...</p></div>';

    BacaAuth.getLeaderboardWithBots(currentPeriod).then(function (data) {
      leaderboardData = data;
      renderList(listEl, data);
    }).catch(function () {
      listEl.innerHTML = '<div class="leaderboard-loading"><p>Could not load leaderboard. Try again later.</p></div>';
    });
  }

  function renderList(listEl, data) {
    if (!data || data.length === 0) {
      listEl.innerHTML = '<div class="leaderboard-loading"><p>No readings recorded yet. Be the first to read today!</p></div>';
      return;
    }

    var currentUserId = BacaAuth.getUser()?.id;
    var html = '';

    data.forEach(function (entry, idx) {
      var rank = idx + 1;
      var isCurrentUser = entry.user_id === currentUserId;
      var rankClass = '';
      if (rank === 1) rankClass = 'rank-1';
      else if (rank === 2) rankClass = 'rank-2';
      else if (rank === 3) rankClass = 'rank-3';

      var rankIcon = '';
      if (rank === 1) rankIcon = '<i class="fa-solid fa-crown"></i>';
      else if (rank === 2) rankIcon = '<i class="fa-solid fa-medal"></i>';
      else if (rank === 3) rankIcon = '<i class="fa-solid fa-medal"></i>';
      else rankIcon = '#' + rank;

      var name = escapeHtml(entry.display_name || 'Anonymous');
      // NOTE: AI bot entries are shown without any badge so the leaderboard
      // feels populated with real readers. The is_bot flag is still kept on
      // the data so you can re-enable a badge later if you want.
      // Bots are automatically removed once real Supabase users reach 30
      // (see getLeaderboardWithBots in baca-auth.js).
      if (isCurrentUser) name += ' <span class="leaderboard-you-badge">You</span>';

      var readingTime = formatTime(entry.reading_seconds_today || 0);
      var pages = entry.pages_today || 0;
      var streak = entry.streak || 0;

      html += '\
        <div class="leaderboard-row ' + rankClass + (isCurrentUser ? ' current-user' : '') + '">\
          <span class="leaderboard-rank">' + rankIcon + '</span>\
          <span class="leaderboard-name">' + name + '</span>\
          <span class="leaderboard-pages">' + pages + 'p</span>\
          <span class="leaderboard-time">' + readingTime + '</span>\
          <span class="leaderboard-streak">' + (streak > 0 ? '<i class="fa-solid fa-fire"></i> ' + streak : '') + '</span>\
        </div>';
    });

    listEl.innerHTML = html;
  }

  // ================================================================
  // AUTH MODAL
  // ================================================================

  function showAuthModal(mode) {
    // Remove existing modal
    var existing = document.getElementById('baca-auth-modal-overlay');
    if (existing) existing.remove();

    var isSignup = mode === 'signup';
    var title = isSignup ? 'Join Baca' : 'Welcome Back';
    var subtitle = isSignup
      ? 'Track your reading, climb the leaderboard, keep your streak alive.'
      : 'Pick up your reading streak where you left off.';
    var submitText = isSignup ? 'Create My Account' : 'Sign In';
    var switchText = isSignup ? 'Already have an account? Sign in' : 'No account yet? Sign up';
    var switchMode = isSignup ? 'signin' : 'signup';

    // Benefit bullets only on signup mode — they sell the value prop
    // without cluttering the sign-in form.
    var benefits = isSignup
      ? '<ul class="baca-auth-benefits">' +
          '<li><i class="fa-solid fa-trophy"></i> Compete on the daily &amp; weekly leaderboard</li>' +
          '<li><i class="fa-solid fa-fire"></i> Build a reading streak &mdash; don\'t break the chain</li>' +
          '<li><i class="fa-solid fa-bookmark"></i> Resume reading from your last page on any device</li>' +
        '</ul>'
      : '';

    var overlay = document.createElement('div');
    overlay.id = 'baca-auth-modal-overlay';
    overlay.className = 'baca-auth-modal-overlay';
    overlay.innerHTML = '\
      <div class="baca-auth-modal">\
        <button class="baca-auth-close" id="auth-close-btn" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>\
        <div class="baca-auth-header">\
          <img class="baca-auth-logo" src="/images/baca-logo.webp" alt="Baca" width="40" height="40">\
          <h2>' + title + '</h2>\
          <p>' + subtitle + '</p>\
        </div>\
        ' + benefits + '\
        <form id="baca-auth-form" class="baca-auth-form" novalidate>\
          ' + (isSignup ? '\
          <div class="baca-auth-field">\
            <label for="auth-display-name">Display Name</label>\
            <input type="text" id="auth-display-name" placeholder="Shown on the leaderboard" required maxlength="30" autocomplete="name">\
          </div>' : '') + '\
          <div class="baca-auth-field">\
            <label for="auth-email">Email</label>\
            <input type="email" id="auth-email" placeholder="you@example.com" required autocomplete="email">\
          </div>\
          <div class="baca-auth-field">\
            <label for="auth-password">Password</label>\
            <div class="baca-auth-password-wrap">\
              <input type="password" id="auth-password" placeholder="At least 6 characters" required minlength="6" autocomplete="' + (isSignup ? 'new-password' : 'current-password') + '">\
              <button type="button" class="baca-auth-password-toggle" id="auth-pw-toggle" aria-label="Show password">\
                <i class="fa-solid fa-eye"></i>\
              </button>\
            </div>\
          </div>\
          <div class="baca-auth-error" id="auth-error"></div>\
          <button type="submit" class="baca-auth-submit" id="auth-submit-btn">' + submitText + '</button>\
        </form>\
        <button class="baca-auth-switch" id="auth-switch-btn">' + switchText + '</button>\
      </div>';

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    // Wire close
    document.getElementById('auth-close-btn').addEventListener('click', closeAuthModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeAuthModal();
    });

    // Esc to close
    function onEsc(e) {
      if (e.key === 'Escape') {
        closeAuthModal();
        document.removeEventListener('keydown', onEsc);
      }
    }
    document.addEventListener('keydown', onEsc);

    // Password visibility toggle
    var pwToggle = document.getElementById('auth-pw-toggle');
    if (pwToggle) {
      pwToggle.addEventListener('click', function () {
        var pw = document.getElementById('auth-password');
        var icon = pwToggle.querySelector('i');
        if (pw.type === 'password') {
          pw.type = 'text';
          icon.className = 'fa-solid fa-eye-slash';
        } else {
          pw.type = 'password';
          icon.className = 'fa-solid fa-eye';
        }
      });
    }

    // Wire switch
    document.getElementById('auth-switch-btn').addEventListener('click', function () {
      closeAuthModal();
      showAuthModal(switchMode);
    });

    // Wire form submit
    document.getElementById('baca-auth-form').addEventListener('submit', function (e) {
      e.preventDefault();
      handleAuthSubmit(isSignup);
    });

    // Auto-focus the first empty field
    setTimeout(function () {
      var firstField = isSignup
        ? document.getElementById('auth-display-name')
        : document.getElementById('auth-email');
      if (firstField) firstField.focus();
    }, 50);
  }

  function closeAuthModal() {
    var overlay = document.getElementById('baca-auth-modal-overlay');
    if (overlay) overlay.remove();
    document.body.style.overflow = '';
  }

  function handleAuthSubmit(isSignup) {
    var errorEl = document.getElementById('auth-error');
    var submitBtn = document.getElementById('auth-submit-btn');
    errorEl.textContent = '';
    errorEl.style.display = 'none';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Please wait...';

    var email = document.getElementById('auth-email').value.trim();
    var password = document.getElementById('auth-password').value;
    var displayName = isSignup ? document.getElementById('auth-display-name').value.trim() : null;

    if (!email || !password) {
      showAuthError('Please fill in all fields');
      submitBtn.disabled = false;
      submitBtn.textContent = isSignup ? 'Create My Account' : 'Sign In';
      return;
    }

    var promise;
    if (isSignup) {
      if (!displayName || displayName.length < 2) {
        showAuthError('Please enter a display name (at least 2 characters)');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Create My Account';
        return;
      }
      promise = BacaAuth.signUp(email, password, displayName);
    } else {
      promise = BacaAuth.signIn(email, password);
    }

    promise.then(function (result) {
      if (isSignup && result && result.needsConfirmation) {
        closeAuthModal();
        showToast('Check your email to confirm your account, then sign in.');
      } else {
        closeAuthModal();
        if (isSignup) {
          // Brand-new user: warm welcome + nudge them to start reading.
          // The leaderboard re-render below will show the "Start Reading" CTA.
          showToast('Welcome to Baca! Tap "Start Reading" to begin.');
        } else {
          showToast('Welcome back!');
        }
        render(); // re-render leaderboard with logged-in state (shows the CTA)
      }
    }).catch(function (err) {
      showAuthError(err.message || 'Authentication failed. Please try again.');
      submitBtn.disabled = false;
      submitBtn.textContent = isSignup ? 'Create My Account' : 'Sign In';
    });
  }

  function showAuthError(msg) {
    var errorEl = document.getElementById('auth-error');
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.style.display = 'block';
    }
  }

  function showToast(msg) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
    } else {
      var t = document.getElementById('toast');
      if (t) {
        t.textContent = msg;
        t.classList.add('show');
        setTimeout(function () { t.classList.remove('show'); }, 3500);
      }
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ================================================================
  // EXPOSE PUBLIC API
  // ================================================================

  window.BacaLeaderboard.render = render;
  window.BacaLeaderboard.refresh = refresh;
  window.BacaLeaderboard.showAuthModal = showAuthModal;

  // Listen for auth changes to re-render
  if (window.BacaAuth) {
    BacaAuth.onAuthChange(function () {
      render();
    });
  }
})();
