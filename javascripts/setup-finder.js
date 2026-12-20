/* Setup finder on the home page.
   Interaction mirrors the former Racket Advice form: one question at a time
   inside a long box, each as a dropdown that advances on its own, with Back /
   Continue and an optional notes line before the recommendation is shown. */
(function () {
  "use strict";

  var root = document.querySelector(".mg-setup-finder");
  if (!root) return;
  var form = root.querySelector("#sf-form");
  if (!form) return;

  var resultBox = root.querySelector("#resultBox");
  var resTitle = root.querySelector("#resTitle");
  var resReason = root.querySelector("#resReason");
  var resBlade = root.querySelector("#resBlade");
  var resBladeNote = root.querySelector("#resBladeNote");
  var resFH = root.querySelector("#resFH");
  var resFHNote = root.querySelector("#resFHNote");
  var resBH = root.querySelector("#resBH");
  var resBHNote = root.querySelector("#resBHNote");
  var resLink = root.querySelector("#resLink");
  var resAdvice = root.querySelector("#resAdviceLink");
  var resetBtn = root.querySelector("#resetBtn");

  var screens = Array.prototype.slice.call(form.querySelectorAll(".mg-adv-screen"));
  var back = form.querySelector(".mg-adv-back");
  var next = form.querySelector(".mg-adv-next");
  var submit = form.querySelector(".mg-adv-submit");
  var note = root.querySelector("#sf-note");
  var label = root.querySelector("#sf-step-label");
  var fill = root.querySelector("#sf-progress-fill");
  var names = [
    "Question 1 of 3 · Your Skill Level",
    "Question 2 of 3 · Primary Playing Style",
    "Question 3 of 3 · What Do You Want to Enhance?"
  ];
  var current = 0;
  var timer = null;

  var selects = {
    level: form.querySelector('select[name="level"]'),
    style: form.querySelector('select[name="style"]'),
    focus: form.querySelector('select[name="focus"]')
  };

  function show(index) {
    current = Math.max(0, Math.min(screens.length - 1, index));
    screens.forEach(function (screen, i) {
      screen.hidden = i !== current;
    });
    label.textContent = names[current];
    fill.style.width = Math.round(((current + 1) / screens.length) * 100) + "%";
    back.hidden = current === 0;
    submit.hidden = current !== screens.length - 1;
    var select = screens[current].querySelector(".mg-adv-select");
    next.hidden = !select || !select.value || current === screens.length - 1;
    note.hidden = true;
    screens[current].setAttribute("tabindex", "-1");
    screens[current].focus({ preventScroll: true });
  }

  function scheduleAdvance() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (current < screens.length - 1) show(current + 1);
    }, 220);
  }

  form.addEventListener("change", function (event) {
    var select = event.target;
    if (!select.classList || !select.classList.contains("mg-adv-select")) return;
    if (!select.value) return;
    scheduleAdvance();
  });

  back.addEventListener("click", function () {
    clearTimeout(timer);
    show(current - 1);
  });

  next.addEventListener("click", function () {
    clearTimeout(timer);
    show(current + 1);
  });

  function buildRecommendation(input) {
    var level = input.level;
    var style = input.style;
    var focus = input.focus;

    if (level === "A") {
      return {
        title: "Balanced Control Starter Setup",
        reason: "At the beginner stage, blade speed matters less than touch and consistency. A forgiving all-wood blade helps you develop clean strokes and better ball placement before moving to carbon.",
        blade: focus === "power" ? "7-Ply All-Wood" : "5-Ply All-Wood",
        bladeNote: "Light, predictable feel with strong control.",
        fh: "Tacky Inverted (Soft–Medium)",
        fhNote: "Great for learning spin & controlling arcs.",
        bh: "Grippy / Tensor Inverted (Soft–Medium)",
        bhNote: "Easy blocks, pushes, and forgiving backhand drives."
      };
    }

    if (style === "def") {
      return {
        title: "Modern Control / Defensive Setup",
        reason: "Designed to absorb opponent power, maximize touch in the short game, and create disruptive variation.",
        blade: focus === "power" ? "Inner Fiber (Control)" : "5-Ply All-Wood",
        bladeNote: "Soft dwell time for chopping and blocking.",
        fh: "Tacky Inverted (Medium)",
        fhNote: "Heavy spin on chops and selective counter-loops.",
        bh: "Long Pips / Short Pips",
        bhNote: "Maximizes spin reversal and changes of pace."
      };
    }

    if (style === "hit") {
      return {
        title: "Crisp Flat-Hit & Blocking Setup",
        reason: "Prioritizes direct rebound speed, stable blocks, and effortless power on high balls close to the table.",
        blade: focus === "control" ? "7-Ply All-Wood" : "Outer Fiber (ALC / Carbon)",
        bladeNote: "Direct trajectory with minimal dwell lag.",
        fh: "Grippy / Tensor Inverted (or Short Pips)",
        fhNote: "Fast rebound and easy flat drives.",
        bh: "Grippy / Tensor Inverted (Medium)",
        bhNote: "Reliable passive blocking and crisp punches."
      };
    }

    if (style === "attack") {
      var useOuter = focus === "power" || (level === "D" && focus !== "control");
      return {
        title: "Fast Attack + Loop Setup",
        reason: "Balances brisk close-to-table hitting speed with enough spin potential to open up against backspin.",
        blade: useOuter ? "Outer Fiber (ALC / ZLC)" : "7-Ply All-Wood",
        bladeNote: useOuter
          ? "High top-end speed and crisp counter-blocks."
          : "All-round pace with great placement control.",
        fh: focus === "control"
          ? "Tacky Inverted (Medium)"
          : "Grippy / Tensor Inverted (Medium–Hard)",
        fhNote: "Fast arc with solid blocking stability.",
        bh: "Grippy / Tensor Inverted (Medium)",
        bhNote: "Snappy backhand drives and active blocks."
      };
    }

    // Default: style === "loop"
    var blade = "Inner Fiber (ALC)";
    var bladeNote = "Wood-like touch on soft shots, strong kick on full loops.";
    if (focus === "control") {
      blade = level === "B" ? "5-Ply or 7-Ply All-Wood" : "Inner Fiber (Control)";
      bladeNote = "Extra dwell time for high-consistency arcs.";
    } else if (focus === "power" && (level === "D" || level === "C")) {
      blade = "Outer Fiber (ALC / Viscaria-style)";
      bladeNote = "Heavier ball quality and faster mid-distance rallies.";
    }

    return {
      title: "Modern Loop + Attack Setup",
      reason: "Built to reinforce heavy topspin generation, active acceleration, and reliable rally consistency.",
      blade: blade,
      bladeNote: bladeNote,
      fh: focus === "power" ? "Tacky Inverted (Hard, 39°–40°)" : "Tacky Inverted (Medium–Hard)",
      fhNote: "High spin ceiling with crisp loop arcs.",
      bh: focus === "control" ? "Grippy Inverted (Soft–Medium)" : "Grippy / Hybrid Inverted (Medium)",
      bhNote: "Easy opening loops, strong spin, and confident counters."
    };
  }

  function renderResult(answers) {
    var rec = buildRecommendation(answers);
    resTitle.textContent = rec.title;
    resReason.textContent = rec.reason;
    resBlade.textContent = rec.blade;
    resBladeNote.textContent = rec.bladeNote;
    resFH.textContent = rec.fh;
    resFHNote.textContent = rec.fhNote;
    resBH.textContent = rec.bh;
    resBHNote.textContent = rec.bhNote;
    if (resLink) resLink.setAttribute("href", "/catalog/");
    if (resAdvice) {
      var levelOpt = selects.level.options[selects.level.selectedIndex];
      var styleOpt = selects.style.options[selects.style.selectedIndex];
      var focusOpt = selects.focus.options[selects.focus.selectedIndex];
      var lines = [
        "Hi, please recommend specific blades and rubbers for my table tennis setup.",
        "",
        "Setup Finder result: " + rec.title,
        "Blade type: " + rec.blade,
        "FH rubber: " + rec.fh,
        "BH rubber: " + rec.bh,
        "",
        "Skill level: " + (levelOpt ? levelOpt.textContent : ""),
        "Playing style: " + (styleOpt ? styleOpt.textContent : ""),
        "Focus: " + (focusOpt ? focusOpt.textContent : ""),
        "",
        "Could you recommend specific blades/rubbers and a quote?"
      ];
      resAdvice.setAttribute(
        "href",
        "https://wa.me/8618627156285?text=" + encodeURIComponent(lines.join("\n"))
      );
    }
    resultBox.classList.add("visible");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearTimeout(timer);
    var answers = {
      level: selects.level.value,
      style: selects.style.value,
      focus: selects.focus.value
    };
    var missing = ["level", "style", "focus"].filter(function (key) {
      return !answers[key];
    });
    if (missing.length) {
      var index = missing[0] === "level" ? 0 : missing[0] === "style" ? 1 : 2;
      show(index);
      note.textContent = "Pick one answer on each question — then I can show your setup.";
      note.hidden = false;
      return;
    }
    form.hidden = true;
    renderResult(answers);
    resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      resultBox.classList.remove("visible");
      form.hidden = false;
      show(0);
    });
  }

  show(0);
})();
