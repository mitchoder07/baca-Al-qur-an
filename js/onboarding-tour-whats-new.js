/* onboarding-tour-whats-new.js - "What's New" tour for returning users
 *
 * v42: When a user who has ALREADY seen the regular first-time tour opens
 * the app after this update, we auto-play a SHORT tour that highlights
 * only the new things — they don't need the full walkthrough again.
 *
 * Brand-new users instead get the regular tour (HOME_STEPS / MOBILE_STEPS),
 * which has been updated to include the new leaderboard section inline.
 *
 * Versioning:
 *   Each "what's new" release uses its own localStorage key (below) so a
 *   future v43 update can ship a new what's-new tour and it will play
 *   once for everyone — even users who already saw the v42 one.
 *
 * This file is consumed by onboarding-tour.js. The engine's
 * maybeAutoStart() decides whether to play the regular tour (new user)
 * or this what's-new tour (returning user).
 *
 * Public API:
 *   BacaTour.WHATS_NEW_STEPS         - the step list
 *   BacaTour.WHATS_NEW_VERSION       - 'v42' (bumped per release)
 *   BacaTour.startWhatsNew()         - manually start this tour
 */

(function () {
  'use strict';

  window.BacaTour = window.BacaTour || {};

  // Bump this for every release that ships a new "what's new" tour.
  // The engine builds the localStorage key from this string.
  window.BacaTour.WHATS_NEW_VERSION = 'v42';

  window.BacaTour.WHATS_NEW_STEPS = [
    // ─── 1. Welcome back ────────────────────────────────────────────────
    {
      target: 'body',
      title: "What's new in Baca",
      body: "We just shipped a few upgrades. Here is a quick 30-second tour of what changed. Press Next to walk through them, or Skip to explore on your own.",
      placement: 'center',
      skipIfMissing: false,
    },

    // ─── 2. The new leaderboard section ─────────────────────────────────
    {
      target: '#leaderboard-section',
      title: 'Reading Leaderboard',
      body: "New: a daily and weekly leaderboard. Sign up to see where you rank among Baca readers worldwide, keep your reading streak alive with the fire icon, and watch yourself climb the board as you read.",
      placement: 'top',
      // Hidden until Supabase is configured; also hidden on the mushaf page.
      skipIfMissing: true,
    },

    // ─── 3. Start / Continue Reading CTA ────────────────────────────────
    {
      target: '#leaderboard-section',
      title: 'Start reading in one tap',
      body: 'Once you sign in, a green button appears right inside the leaderboard card. It says "Start Reading" the first time, then becomes "Continue Reading — Page N" so you can pick up exactly where you stopped.',
      placement: 'top',
      skipIfMissing: true,
    },

    // ─── 4. Smoother scrollbars + friendlier signup ─────────────────────
    {
      target: 'body',
      title: 'Smoother everywhere',
      body: 'We rebuilt the scrollbars across the whole app — no more clunky gray sliders with arrow buttons. The signup modal is also friendlier now: password show/hide, clearer copy, and a benefits list so you know exactly what you are signing up for.',
      placement: 'center',
      skipIfMissing: false,
    },

    // ─── 5. Closing ─────────────────────────────────────────────────────
    {
      target: 'body',
      title: "That's what's new",
      body: "Open the leaderboard, sign up, and tap Start Reading to begin climbing today. Jazak Allah Khayr for reading with Baca.",
      placement: 'center',
      skipIfMissing: false,
    },
  ];
})();
