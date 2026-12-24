(function () {
  function initProgressBar() {
    var progressBar = document.getElementById("progress");
    var navbar = document.getElementById("navbar");
    if (!progressBar || !navbar) return;

    function getMaxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function updatePosition() {
      // From 768px the navbar is fixed, so the page and the bar start below it.
      // On phones the header sits in the page flow and the stylesheet places the bar, so nothing is set here.
      if (window.getComputedStyle(navbar).position === "fixed") {
        var navHeight = navbar.offsetHeight || 56;
        document.body.style.paddingTop = navHeight + "px";
        progressBar.style.top = navHeight + "px";
      } else {
        document.body.style.paddingTop = "";
        progressBar.style.top = "";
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

    // The navbar can still change height after a resize was handled (links that wrap, padding that is animating).
    if (window.ResizeObserver) {
      new ResizeObserver(updatePosition).observe(navbar, { box: "border-box" });
    }

    // Older engines watch only the content box, which animating padding does not change, so measure once more at the end.
    navbar.addEventListener("transitionend", function (event) {
      if (event.target === navbar) updatePosition();
    });
  }

  if (document.readyState === "complete") {
    initProgressBar();
  } else {
    window.addEventListener("load", function () {
      window.setTimeout(initProgressBar, 50);
    });
  }
})();
