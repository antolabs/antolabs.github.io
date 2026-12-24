document.addEventListener("DOMContentLoaded", function () {
  // On a phone the zoom overlay cannot make the wide framework figure larger than the screen,
  // so a tap opens the original image file instead, where it can be pinched and panned.
  var narrowScreen = window.matchMedia("(max-width: 767px)");
  var wideFigures = Array.prototype.slice.call(document.querySelectorAll(".research-vision-figure img[data-zoomable]"));
  wideFigures.forEach(function (image) {
    image.addEventListener("click", function () {
      if (!narrowScreen.matches) return;
      var source = image.getAttribute("src");
      var opened = window.open(source, "_blank");
      if (opened) {
        opened.opener = null;
      } else {
        // In-app browsers often refuse new tabs; show the image in this tab instead.
        window.location.assign(source);
      }
    });
  });

  if (typeof mediumZoom !== "function") return;
  window.medium_zoom = mediumZoom("[data-zoomable]", {
    margin: 24,
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color").trim() + "ee",
  });

  // The overlay stays on wider screens and is switched off for the wide figure on narrow ones.
  function syncWideFigures() {
    if (!wideFigures.length) return;
    if (narrowScreen.matches) {
      window.medium_zoom.detach(wideFigures);
    } else {
      window.medium_zoom.attach(wideFigures);
    }
  }
  syncWideFigures();
  if (narrowScreen.addEventListener) narrowScreen.addEventListener("change", syncWideFigures);
});
