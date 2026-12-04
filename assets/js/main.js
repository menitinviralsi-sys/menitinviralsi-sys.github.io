/* ==========================================================================
   TUNTAS — Landing page interactions
   Vanilla JavaScript, no external dependencies.
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var header = document.querySelector("[data-header]");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navMenu = document.querySelector("[data-nav-menu]");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav-link]"));
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     Dynamic copyright year
     ------------------------------------------------------------------------ */

  var yearNodes = document.querySelectorAll("[data-year]");
  var currentYear = String(new Date().getFullYear());
  Array.prototype.forEach.call(yearNodes, function (node) {
    node.textContent = currentYear;
  });

  /* ------------------------------------------------------------------------
     Header elevation on scroll
     ------------------------------------------------------------------------ */

  function updateHeader() {
    if (!header) {
      return;
    }
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */

  function isMenuOpen() {
    return !!navMenu && navMenu.classList.contains("is-open");
  }

  function setMenu(open) {
    if (!navMenu || !navToggle) {
      return;
    }
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      setMenu(!isMenuOpen());
    });

    navMenu.addEventListener("click", function (event) {
      var target = event.target;
      if (target instanceof Element && target.closest("a")) {
        setMenu(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (!isMenuOpen()) {
        return;
      }
      var target = event.target;
      if (
        target instanceof Node &&
        !navMenu.contains(target) &&
        !navToggle.contains(target)
      ) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && isMenuOpen()) {
        setMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll spy for primary navigation
     ------------------------------------------------------------------------ */

  var sections = navLinks
    .map(function (link) {
      var href = link.getAttribute("href") || "";
      if (href.charAt(0) !== "#" || href.length < 2) {
        return null;
      }
      var section = document.getElementById(href.slice(1));
      return section ? { link: link, section: section } : null;
    })
    .filter(Boolean);

  function setActiveLink(activeLink) {
    navLinks.forEach(function (link) {
      var active = link === activeLink;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          });

        if (!visible.length) {
          return;
        }

        var match = sections.find(function (item) {
          return item.section === visible[0].target;
        });

        if (match) {
          setActiveLink(match.link);
        }
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: [0, 0.1, 0.5] }
    );

    sections.forEach(function (item) {
      spyObserver.observe(item.section);
    });
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */

  function showAllReveals() {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  if (!revealItems.length) {
    /* Nothing to reveal. */
  } else if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    showAllReveals();
  } else {
    revealItems.forEach(function (item) {
      var parent = item.parentElement;
      if (!parent) {
        return;
      }
      var siblings = Array.prototype.filter.call(parent.children, function (child) {
        return child.classList.contains("reveal");
      });
      var index = siblings.indexOf(item);
      if (index > 0) {
        item.style.transitionDelay = Math.min(index, 5) * 65 + "ms";
      }
    });

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.12 }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });

    if (typeof prefersReducedMotion.addEventListener === "function") {
      prefersReducedMotion.addEventListener("change", function (event) {
        if (event.matches) {
          showAllReveals();
        }
      });
    }
  }

})();
