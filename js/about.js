(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    var started = false;

    function run() {
      if (started) return;
      started = true;
      counters.forEach(function (el) {
        var target = parseInt(el.getAttribute("data-target"), 10);
        var suffix = el.getAttribute("data-suffix") || "";
        var duration = 2000;
        var start = null;

        function step(timestamp) {
          if (start === null) start = timestamp;
          var progress = timestamp - start;
          var pct = Math.min(progress / duration, 1);
          el.textContent = Math.floor(target * pct) + suffix;
          if (progress < duration) requestAnimationFrame(step);
          else el.textContent = target + suffix;
        }

        requestAnimationFrame(step);
      });
    }

    var container = document.querySelector("[data-about-stats]");
    if (container) {
      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              run();
              obs.disconnect();
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(container);
    } else {
      run();
    }
  });
})();
