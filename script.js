(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var header = document.querySelector(".site-header");
  var reduceMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var I = window.AgentDJI18n;
  var THEME_KEY = "agentdj-theme";

  function preferredTheme() {
    var s = null;
    try {
      s = localStorage.getItem(THEME_KEY);
    } catch (e) {}
    if (s === "dark" || s === "light") return s;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function currentLang() {
    var ln = document.documentElement.getAttribute("lang") || "ko";
    if (ln.slice(0, 2) === "ja") return "ja";
    if (ln.slice(0, 2) === "en") return "en";
    return "ko";
  }

  function applyTheme(theme) {
    if (theme !== "dark" && theme !== "light") theme = "light";
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    var btn = document.querySelector(".theme-toggle");
    if (!btn || !I) return;
    btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    var lang = currentLang();
    var labelKey = theme === "light" ? "theme.useDark" : "theme.useLight";
    btn.setAttribute("aria-label", I.getText(lang, labelKey));
  }

  function themeFromDoc() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }

  function syncLangButtons(lang) {
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      var l = b.getAttribute("data-lang");
      var active = l === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  applyTheme(preferredTheme());

  if (!I) {
    console.warn("AgentDJI18n not loaded.");
  } else {
    var initialLang = I.getLang() || "ko";
    I.applyLanguage(initialLang);
    syncLangButtons(initialLang);
    applyTheme(themeFromDoc());
  }

  function setReducedMotion() {
    document.documentElement.classList.toggle(
      "reduced-motion",
      reduceMotionMq.matches,
    );
  }

  reduceMotionMq.addEventListener("change", setReducedMotion);
  setReducedMotion();

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang") || "ko";
      if (I) {
        I.applyLanguage(lang);
        syncLangButtons(lang);
      }
      applyTheme(themeFromDoc());
      closeNav();
    });
  });

  var themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  }

  function navSrOpen() {
    return I ? I.getText(currentLang(), "nav.toggleOpen") : "메뉴 열기";
  }

  function navSrClose() {
    return I ? I.getText(currentLang(), "nav.toggleClose") : "메뉴 닫기";
  }

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    var sr = toggle.querySelector(".sr-only");
    if (sr) sr.textContent = navSrOpen();
  }

  function openNav() {
    if (!nav || !toggle) return;
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    var sr = toggle.querySelector(".sr-only");
    if (sr) sr.textContent = navSrClose();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) closeNav();
      else openNav();
    });

    nav.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest && t.closest('a[href^="#"]')) closeNav();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  if (header) {
    function onScroll() {
      var y = window.scrollY;
      header.classList.toggle("header-scrolled", y > 12);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (!reduceMotionMq.matches) {
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -48px 0px", threshold: 0.12 },
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      var target = document.querySelector(hash);
      if (!target || reduceMotionMq.matches) return;
      e.preventDefault();
      var hdr = document.querySelector(".site-header");
      var oh = hdr ? hdr.offsetHeight : 0;
      var gap = 14;
      var top =
        target.getBoundingClientRect().top + window.scrollY - oh - gap;
      window.scrollTo({ top: top, behavior: "smooth" });
      if (history.replaceState) history.replaceState(null, "", hash);
    });
  });

  var formNext = document.getElementById("form-next");
  if (formNext && window.location && window.location.href) {
    try {
      var u = new URL(window.location.href);
      u.hash = "";
      u.searchParams.set("thanks", "1");
      formNext.value = u.toString();
    } catch (err) {
      formNext.value = window.location.href.split("#")[0] + "?thanks=1";
    }
  }

  function checkThanks() {
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("thanks") !== "1") return;
      var banner = document.getElementById("cta-thanks");
      if (banner) {
        banner.removeAttribute("hidden");
        banner.focus();
      }
      params.delete("thanks");
      var q = params.toString();
      var url =
        window.location.pathname +
        (q ? "?" + q : "") +
        (window.location.hash || "");
      if (window.history.replaceState) {
        window.history.replaceState(null, "", url);
      }
    } catch (e) {}
  }
  checkThanks();

  document.addEventListener("agentdj:lang", function () {
    closeNav();
    applyTheme(themeFromDoc());
    var tg = toggle && toggle.querySelector(".sr-only");
    if (tg && nav && nav.classList.contains("is-open")) {
      tg.textContent = navSrClose();
    } else if (tg) {
      tg.textContent = navSrOpen();
    }
  });
})();
