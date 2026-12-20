/*
 * Asif Edits Style Library — free Google login with Firebase Auth.
 *
 * No domain to buy: Firebase gives the login service free, and the site
 * can stay on its free address (GitHub Pages, Railway, etc.).
 *
 * SETUP (one time, about 5 minutes):
 *   1. Go to console.firebase.google.com and create a free project.
 *   2. Open Authentication -> Sign-in method -> enable Google.
 *   3. Open Project settings -> Your apps -> Web app (</>) and copy the
 *      firebaseConfig values it shows.
 *   4. Paste those values into ASIF_FIREBASE_CONFIG in index.html,
 *      replacing every PASTE_... placeholder.
 *   5. In Authentication -> Settings -> Authorized domains, add the
 *      address where this page lives (for example
 *      asifedits.github.io or your Railway domain). localhost is
 *      already allowed for testing.
 * After step 4 the "Continue with Google" button works. Until then it
 * shows these steps and email login keeps working as before.
 */
(function () {
  "use strict";

  var SDK_VERSION = "10.12.2";
  var SDK_BASE = "https://www.gstatic.com/firebasejs/" + SDK_VERSION + "/";

  function config() {
    return window.ASIF_FIREBASE_CONFIG || {};
  }

  function isConfigured() {
    var c = config();
    return ["apiKey", "authDomain", "projectId", "appId"].every(function (key) {
      var value = c[key];
      return typeof value === "string" && value.length > 0 && value.indexOf("PASTE_") !== 0;
    });
  }

  var sdkPromise = null;
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = function () { reject(new Error("Could not load Google login. Check your internet and try again, or use email below.")); };
      document.head.appendChild(script);
    });
  }

  function loadSdk() {
    if (!sdkPromise) {
      sdkPromise = loadScript(SDK_BASE + "firebase-app-compat.js")
        .then(function () { return loadScript(SDK_BASE + "firebase-auth-compat.js"); })
        .then(function () {
          if (!window.firebase.apps.length) window.firebase.initializeApp(config());
          return window.firebase.auth();
        });
    }
    return sdkPromise;
  }

  var SETUP_NOTE =
    "Google login is ready in the code — one free Firebase setup is left, and no domain has to be bought. " +
    "1) console.firebase.google.com par free project banao. " +
    "2) Authentication > Sign-in method > Google enable karo. " +
    "3) Project settings > Your apps > Web app (</>) se firebaseConfig copy karo. " +
    "4) Woh values index.html mein ASIF_FIREBASE_CONFIG mein paste karo. " +
    "5) Authentication > Settings > Authorized domains mein apni site ka address add karo (masalan asifedits.github.io). " +
    "Us ke baad ye button chalega. Abhi email se account bana lo — same 100 free credits.";

  function friendlyError(err) {
    var code = err && err.code ? err.code : "";
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
      return "Google window band ho gaya. Dobara try karo, ya email se login karo.";
    }
    if (code === "auth/unauthorized-domain") {
      return "Ye site address Firebase mein allowed nahi hai. Firebase > Authentication > Settings > Authorized domains mein ye address add karo, phir try karo.";
    }
    if (code === "auth/popup-blocked") {
      return "Browser ne Google window rok diya. Popups allow karo aur dobara try karo, ya email se login karo.";
    }
    if (code === "auth/network-request-failed") {
      return "Internet problem hai. Connection check karke dobara try karo, ya email se login karo.";
    }
    return "Google login nahi hua. Dobara try karo, ya email se login karo — same 100 free credits.";
  }

  // Called by the "Continue with Google" button in the login dialog.
  window.AsifEditsGoogleLogin = function (handlers) {
    handlers = handlers || {};
    var notice = handlers.notice || function () {};
    var error = handlers.error || notice;
    var onProfile = handlers.onProfile || function () {};

    if (!isConfigured()) {
      notice(SETUP_NOTE);
      return;
    }

    notice("Google khul raha hai… apna Google account choose karo.");
    loadSdk()
      .then(function (auth) {
        var provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        return auth.signInWithPopup(provider);
      })
      .then(function (result) {
        var user = result && result.user;
        if (!user || !user.email) throw new Error("no-email");
        notice("");
        onProfile({
          name: user.displayName || "",
          email: user.email,
          uid: user.uid,
          photoURL: user.photoURL || ""
        });
      })
      .catch(function (err) {
        notice("");
        error(friendlyError(err));
      });
  };

  window.AsifEditsGoogleConfigured = isConfigured;
})();
