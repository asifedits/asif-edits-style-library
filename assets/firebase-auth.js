/*
 * Asif Edits Style Library — Google, Facebook and Apple login
 * with Firebase Auth. All three buttons are ready in the code.
 *
 * Free test mode: login is OPTIONAL. Packs, copy and SKILL.md
 * download work without login. Login only saves work/history.
 *
 * SETUP (one time, by Asif):
 *   1. console.firebase.google.com -> create a free project.
 *   2. Authentication -> Sign-in method -> enable Google.
 *      Facebook: also create a Meta app (developers.facebook.com),
 *      then paste its App ID + App Secret into Firebase Facebook
 *      provider, and add the Firebase OAuth redirect URI shown
 *      there into the Meta app's Facebook Login settings.
 *      Apple: needs an Apple Developer account; enable Apple in
 *      Firebase and add the Services ID + key from Apple.
 *   3. Project settings -> Your apps -> Web app (</>) -> copy the
 *      firebaseConfig values into ASIF_FIREBASE_CONFIG in
 *      index.html, replacing every PASTE_... placeholder.
 *   4. Authentication -> Settings -> Authorized domains -> add
 *      this site's address (e.g. asifedits.github.io or the
 *      Railway domain). localhost works already for testing.
 * After step 3, the enabled buttons work. Until then each button
 * shows these steps and email login keeps working.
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
      script.onerror = function () { reject(new Error("Could not load login. Check your internet and try again, or use email below.")); };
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

  function setupNote(provider) {
    var extra = "";
    if (provider === "Facebook") {
      extra = " Facebook ke liye Meta app (developers.facebook.com) bana kar uski App ID + App Secret Firebase ke Facebook provider mein dalni hogi.";
    } else if (provider === "Apple") {
      extra = " Apple ke liye Apple Developer account chahiye; Firebase mein Apple enable karke Services ID + key dalni hogi.";
    }
    return provider + " login code mein ready hai — ek free Firebase setup baqi hai, domain khareedna nahi hai. " +
      "1) console.firebase.google.com par free project banao. " +
      "2) Authentication > Sign-in method > " + provider + " enable karo." + extra + " " +
      "3) Project settings > Your apps > Web app (</>) se firebaseConfig copy karke index.html mein ASIF_FIREBASE_CONFIG mein paste karo. " +
      "4) Authentication > Settings > Authorized domains mein apni site ka address add karo (masalan asifedits.github.io). " +
      "Us ke baad ye button chalega. Abhi free test mode hai — login ke baghair sab free hai, ya neeche email se account bana lo.";
  }

  function friendlyError(provider, err) {
    var code = err && err.code ? err.code : "";
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
      return provider + " window band ho gaya. Dobara try karo, ya email se login karo. Free test mode mein login zaroori nahi hai.";
    }
    if (code === "auth/unauthorized-domain") {
      return "Ye site address Firebase mein allowed nahi hai. Firebase > Authentication > Settings > Authorized domains mein ye address add karo, phir try karo.";
    }
    if (code === "auth/popup-blocked") {
      return "Browser ne " + provider + " window rok diya. Popups allow karo aur dobara try karo, ya email se login karo.";
    }
    if (code === "auth/network-request-failed") {
      return "Internet problem hai. Connection check karke dobara try karo, ya email se login karo.";
    }
    if (code === "auth/operation-not-allowed") {
      return provider + " abhi Firebase mein enable nahi hai. Firebase > Authentication > Sign-in method mein " + provider + " enable karo, phir ye button chalega.";
    }
    if (code === "auth/account-exists-with-different-credential") {
      return "Ye email pehle kisi aur tareeqe se account bana chuka hai. Usi tareeqe se login karo, ya email wala login use karo.";
    }
    return provider + " login nahi hua. Dobara try karo, ya email se login karo — free test mode mein sab login ke baghair bhi free hai.";
  }

  function makeProvider(provider) {
    var auth = window.firebase.auth;
    if (provider === "Facebook") {
      var fb = new auth.FacebookAuthProvider();
      fb.addScope("email");
      fb.addScope("public_profile");
      return fb;
    }
    if (provider === "Apple") {
      var apple = new auth.OAuthProvider("apple.com");
      apple.addScope("email");
      apple.addScope("name");
      return apple;
    }
    var google = new auth.GoogleAuthProvider();
    google.setCustomParameters({ prompt: "select_account" });
    return google;
  }

  // Called by the Google / Facebook / Apple buttons in the login dialog.
  window.AsifEditsSocialLogin = function (provider, handlers) {
    provider = provider || "Google";
    handlers = handlers || {};
    var notice = handlers.notice || function () {};
    var error = handlers.error || notice;
    var onProfile = handlers.onProfile || function () {};

    if (!isConfigured()) {
      notice(setupNote(provider));
      return;
    }

    notice(provider + " khul raha hai… apna account choose karo.");
    loadSdk()
      .then(function (auth) {
        return auth.signInWithPopup(makeProvider(provider));
      })
      .then(function (result) {
        var user = result && result.user;
        if (!user) throw new Error("no-user");
        var email = user.email || "";
        if (!email && result.additionalUserInfo && result.additionalUserInfo.profile) {
          email = result.additionalUserInfo.profile.email || "";
        }
        notice("");
        onProfile({
          name: user.displayName || "",
          email: email,
          uid: user.uid,
          photoURL: user.photoURL || "",
          provider: provider
        });
      })
      .catch(function (err) {
        notice("");
        error(friendlyError(provider, err));
      });
  };

  // Backwards compatible: old Google-only call shape.
  window.AsifEditsGoogleLogin = function (handlers) {
    window.AsifEditsSocialLogin("Google", handlers);
  };

  window.AsifEditsGoogleConfigured = isConfigured;
  window.AsifEditsSocialConfigured = isConfigured;
})();
