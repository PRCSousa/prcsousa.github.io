(function () {
  "use strict";

  var STORAGE_KEY = "prcsousa-theme";

  function isDarkTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return Boolean(
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    syncThemeButtons();
  }

  function syncThemeButtons() {
    var dark = isDarkTheme();
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        dark ? "Switch to light theme" : "Switch to dark theme"
      );
      btn.setAttribute(
        "title",
        dark ? "Switch to light theme" : "Switch to dark theme"
      );
    });
  }

  function initThemeToggle() {
    syncThemeButtons();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextTheme = isDarkTheme() ? "light" : "dark";
        try {
          window.localStorage.setItem(STORAGE_KEY, nextTheme);
        } catch (e) {
          // Ignore storage errors in private browsing modes.
        }
        applyTheme(nextTheme);
      });
    });

    // Follow live OS/browser theme changes unless the user explicitly toggled
    if (window.matchMedia) {
      var colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
      if (typeof colorSchemeQuery.addEventListener === "function") {
        colorSchemeQuery.addEventListener("change", function (event) {
          var saved = null;
          try {
            saved = window.localStorage.getItem(STORAGE_KEY);
          } catch (e) {}
          if (saved !== "dark" && saved !== "light") {
            applyTheme(event.matches ? "dark" : "light");
          }
        });
      }
    }
  }

  function initHeaderScroll() {
    var header = document.querySelector("[data-site-header]");
    if (!header) return;

    var rafPending = false;
    var FADE_DISTANCE = 96;

    function update() {
      rafPending = false;
      var y = Math.max(0, window.scrollY || window.pageYOffset || 0);
      var t = Math.min(1, y / FADE_DISTANCE);
      // Smoothstep curve for a progressive, pop-free frosted header fade
      var eased = t * t * (3 - 2 * t);
      header.style.setProperty("--header-opacity", eased.toFixed(3));
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initBlogToggles() {
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll("[data-post-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        var article = button.closest("[data-post-article]");
        if (!article) return;

        var body = article.querySelector("[data-post-body]");
        if (!body) return;

        var willExpand = body.hidden;
        body.hidden = !willExpand;

        var allButtons = article.querySelectorAll("[data-post-toggle]");
        allButtons.forEach(function (btn) {
          btn.setAttribute("aria-expanded", willExpand ? "true" : "false");
          var position = btn.getAttribute("data-post-toggle");
          if (position === "bottom") {
            btn.textContent = willExpand ? "Collapse \u2191" : "Expand \u2193";
          } else {
            btn.textContent = willExpand ? "Collapse" : "Expand";
          }
        });

        if (!willExpand && button.getAttribute("data-post-toggle") === "bottom") {
          article.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start"
          });
        }
      });
    });
  }

  function initNavDropdowns() {
    var dropdownNodes = document.querySelectorAll("[data-nav-dropdown]");
    if (!dropdownNodes.length) return;

    var controllers = [];

    function closeOthers(except) {
      controllers.forEach(function (ctrl) {
        if (ctrl !== except && ctrl.isOpen()) {
          ctrl.close();
        }
      });
    }

    dropdownNodes.forEach(function (dropdown) {
      var trigger = dropdown.querySelector("[data-nav-dropdown-trigger]");
      var menu = dropdown.querySelector("[data-nav-dropdown-menu]");
      if (!trigger || !menu) return;

      var open = false;
      var pinned = false;
      var closeTimer = null;

      function clearCloseTimer() {
        if (closeTimer) {
          window.clearTimeout(closeTimer);
          closeTimer = null;
        }
      }

      function getItems() {
        return Array.prototype.slice.call(menu.querySelectorAll("a[href], button:not([disabled])"));
      }

      function setOpen(nextOpen, options) {
        clearCloseTimer();
        if (nextOpen) {
          closeOthers(controller);
          open = true;
          pinned = Boolean(options && options.pin);
          dropdown.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          menu.setAttribute("aria-hidden", "false");
        } else {
          open = false;
          pinned = false;
          dropdown.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
          menu.setAttribute("aria-hidden", "true");
        }
      }

      function focusItem(index) {
        var items = getItems();
        if (!items.length) return;
        // Force style flush so visibility: hidden -> visible applies before focus
        void menu.offsetHeight;
        var targetIndex = index < 0 ? items.length + index : index;
        targetIndex = ((targetIndex % items.length) + items.length) % items.length;
        items[targetIndex].focus();
      }

      var controller = {
        isOpen: function () {
          return open;
        },
        close: function () {
          setOpen(false);
        },
        contains: function (node) {
          return dropdown.contains(node);
        }
      };

      controllers.push(controller);

      trigger.addEventListener("click", function (event) {
        event.stopPropagation();
        if (open && pinned) {
          setOpen(false);
        } else {
          setOpen(true, { pin: true });
        }
      });

      dropdown.addEventListener("pointerenter", function (event) {
        if (event.pointerType !== "mouse") return;
        clearCloseTimer();
        if (!open) {
          setOpen(true, { pin: false });
        }
      });

      dropdown.addEventListener("pointerleave", function (event) {
        if (event.pointerType !== "mouse" || pinned) return;
        clearCloseTimer();
        closeTimer = window.setTimeout(function () {
          if (!pinned) {
            setOpen(false);
          }
        }, 140);
      });

      trigger.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          setOpen(true, { pin: true });
          focusItem(0);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          setOpen(true, { pin: true });
          focusItem(-1);
        }
      });

      menu.addEventListener("keydown", function (event) {
        var items = getItems();
        if (!items.length) return;
        var currentIndex = items.indexOf(document.activeElement);

        if (event.key === "ArrowDown") {
          event.preventDefault();
          focusItem(currentIndex + 1);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          focusItem(currentIndex - 1);
        } else if (event.key === "Home") {
          event.preventDefault();
          focusItem(0);
        } else if (event.key === "End") {
          event.preventDefault();
          focusItem(-1);
        }
      });

      dropdown.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          setOpen(false);
          trigger.focus();
        }
      });

      dropdown.addEventListener("focusout", function (event) {
        if (open && event.relatedTarget && !dropdown.contains(event.relatedTarget)) {
          setOpen(false);
        }
      });
    });

    document.addEventListener("click", function (event) {
      controllers.forEach(function (ctrl) {
        if (ctrl.isOpen() && !ctrl.contains(event.target)) {
          ctrl.close();
        }
      });
    });
  }

  function init() {
    initThemeToggle();
    initHeaderScroll();
    initBlogToggles();
    initNavDropdowns();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
