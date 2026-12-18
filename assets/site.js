/* Project page: What Makes Robot Motion Hesitant? (HRI 2027)
   Two small enhancements. The page works without this file. */
(function () {
  "use strict";

  /* ---- copy the BibTeX entry ---- */
  var copyBtn = document.querySelector("[data-copy]");
  if (copyBtn && navigator.clipboard && navigator.clipboard.writeText) {
    var source = document.getElementById(copyBtn.getAttribute("data-copy"));
    var idle = copyBtn.textContent;
    copyBtn.hidden = false;
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText(source.textContent.trim()).then(function () {
        copyBtn.textContent = "Copied";
        window.setTimeout(function () { copyBtn.textContent = idle; }, 1800);
      }, function () {
        copyBtn.textContent = "Select the text to copy";
      });
    });
  }

  /* ---- the four motion clips: start together, show when each one arrives ---- */
  var stage = document.querySelector("[data-clips]");
  if (!stage) { return; }

  var clips = Array.prototype.map.call(stage.querySelectorAll(".clip"), function (el) {
    var video = el.querySelector("video");
    video.removeAttribute("controls");            // one shared control replaces the four native ones
    video.muted = true;
    return {
      el: el,
      video: video,
      seconds: parseFloat(el.getAttribute("data-seconds")),
      fill: el.querySelector(".clip-fill"),
      time: el.querySelector(".clip-time")
    };
  });
  var longest = Math.max.apply(null, clips.map(function (c) { return c.seconds; }));
  var master = clips.filter(function (c) { return c.seconds === longest; })[0];
  var button = stage.querySelector("[data-clips-play]");
  var clock = stage.querySelector("[data-clips-clock]");
  var state = "idle";                             // idle | playing | paused | done
  var frame = null;

  function label(s) { return s.toFixed(1) + "\u00a0s"; }

  function paint() {
    var t = Math.min(master.video.currentTime, longest);
    clips.forEach(function (c) {
      var shown = Math.min(t, c.seconds);
      var done = state === "done" || t >= c.seconds - 0.02;
      c.fill.style.width = (100 * shown / longest).toFixed(2) + "%";
      c.time.textContent = done ? "arrives at " + label(c.seconds) : label(shown);
      c.el.classList.toggle("is-done", done);
    });
    clock.textContent = state === "idle" ? "" : "Elapsed: " + label(state === "done" ? longest : t);
  }

  function loop() {
    paint();
    if (state === "playing") { frame = window.requestAnimationFrame(loop); }
  }

  function setState(next) {
    state = next;
    button.textContent = { idle: "Play all four", playing: "Pause", paused: "Resume", done: "Play again" }[next];
    if (frame) { window.cancelAnimationFrame(frame); frame = null; }
    loop();
  }

  function playAll() {
    clips.forEach(function (c) {
      if (!c.video.ended) {
        var p = c.video.play();
        if (p && p.catch) { p.catch(function () {}); }
      }
    });
    setState("playing");
  }

  button.hidden = false;
  button.addEventListener("click", function () {
    if (state === "playing") {
      clips.forEach(function (c) { c.video.pause(); });
      setState("paused");
    } else if (state === "paused") {
      playAll();
    } else {
      clips.forEach(function (c) { c.video.pause(); c.video.currentTime = 0; });
      playAll();
    }
  });

  master.video.addEventListener("ended", function () { setState("done"); });
  setState("idle");
  clips.forEach(function (c) { c.time.textContent = label(c.seconds); });
})();
