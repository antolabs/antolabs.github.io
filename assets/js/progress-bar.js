(function () {
  function initProgressBar() {
    var progressBar = document.getElementById("progress");
    var navbar = document.getElementById("navbar");
    if (!progressBar || !navbar) return;

    var drawer = document.getElementById("navbarNav");
    var toggler = navbar.querySelector(".navbar-toggler");

    function getMaxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    // On narrow screens the open menu makes the navbar as tall as the whole menu.
    // On wide screens the toggler is hidden and the links sit in the bar, so there is no menu to open.
    function menuIsOpen() {
      return !!drawer && !!toggler && toggler.getClientRects().length > 0 && drawer.classList.contains("show");
    }

    function updatePosition() {
      // Keep the offset of the closed bar while the menu is open.
      // Otherwise the page stays pushed down by the height of the menu after it closes.
      if (!menuIsOpen()) {
        var navHeight = navbar.offsetHeight || 56;
        document.body.style.paddingTop = navHeight + "px";
        progressBar.style.top = navHeight + "px";
      }
      progressBar.setAttribute("max", String(getMaxScroll()));
      progressBar.setAttribute("value", String(window.scrollY || 0));
    }

    function onScroll() {
      progressBar.setAttribute("value", String(window.scrollY || 0));
    }

    updatePosition();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updatePosition, { passive: true });

    // Measure again when the menu closes, in case the screen changed while it was open.
    if (drawer && window.MutationObserver) {
      new MutationObserver(function () {
        if (!menuIsOpen()) updatePosition();
      }).observe(drawer, { attributes: true, attributeFilter: ["class"] });
    }
  }

  if (document.readyState === "complete") {
    initProgressBar();
  } else {
    window.addEventListener("load", function () {
      window.setTimeout(initProgressBar, 50);
    });
  }
})();
