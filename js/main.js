(function(){
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("yr").textContent = new Date().getFullYear();

  /* --- sticky header --- */
  var head = document.getElementById("head");
  var onScroll = function(){ head.classList.toggle("is-stuck", window.scrollY > 12); };
  onScroll(); window.addEventListener("scroll", onScroll, {passive:true});

  /* --- mobile nav --- */
  var burger = document.getElementById("burger"), mnav = document.getElementById("mnav");
  burger.addEventListener("click", function(){
    var open = mnav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  /* --- scroll reveal --- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function(el){ el.classList.add("in"); });
  } else {
    var ro = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, {rootMargin:"0px 0px -12% 0px", threshold:0.08});
    reveals.forEach(function(el){ ro.observe(el); });
  }

  /* --- counters --- */
  var counters = document.querySelectorAll("[data-count]");
  var runCount = function(el){
    var target = parseInt(el.getAttribute("data-count"),10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = target.toLocaleString() + suffix; return; }
    var dur = 1400, t0 = null;
    var tick = function(ts){
      if(!t0) t0 = ts;
      var p = Math.min((ts - t0)/dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if(p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ runCount(e.target); co.unobserve(e.target); } });
    }, {threshold:0.5});
    counters.forEach(function(el){ co.observe(el); });
  } else { counters.forEach(runCount); }

  /* --- treatment filter --- */
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll("#tgrid .t-card");
  filters.forEach(function(btn){
    btn.addEventListener("click", function(){
      filters.forEach(function(b){ b.setAttribute("aria-pressed","false"); });
      btn.setAttribute("aria-pressed","true");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function(c){
        var cats = (c.getAttribute("data-cat")||"").split(" ");
        c.hidden = !(f === "all" || cats.indexOf(f) > -1);
      });
    });
  });

  /* --- before / after slider --- */
  document.querySelectorAll(".ba").forEach(function(ba){
    var after = ba.querySelector("[data-after]"),
        handle = ba.querySelector("[data-handle]"),
        knob = ba.querySelector("[data-knob]"),
        dragging = false;
    var set = function(pct){
      pct = Math.max(2, Math.min(98, pct));
      after.style.clipPath = "inset(0 0 0 " + pct + "%)";
      handle.style.left = pct + "%";
      knob.style.left = pct + "%";
      knob.setAttribute("aria-valuenow", Math.round(pct));
    };
    var fromEvent = function(e){
      var r = ba.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      set((x / r.width) * 100);
    };
    var start = function(e){ dragging = true; fromEvent(e); };
    var move = function(e){ if(dragging) fromEvent(e); };
    var end = function(){ dragging = false; };
    ba.addEventListener("mousedown", start);
    ba.addEventListener("touchstart", start, {passive:true});
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move, {passive:true});
    window.addEventListener("mouseup", end);
    window.addEventListener("touchend", end);
    knob.addEventListener("keydown", function(e){
      var cur = parseFloat(knob.getAttribute("aria-valuenow"));
      if(e.key === "ArrowLeft"){ set(cur - 4); e.preventDefault(); }
      if(e.key === "ArrowRight"){ set(cur + 4); e.preventDefault(); }
      if(e.key === "Home"){ set(2); e.preventDefault(); }
      if(e.key === "End"){ set(98); e.preventDefault(); }
    });
  });

  /* --- SKIN ANALYSIS QUIZ --- */
  var quiz = document.getElementById("quizBox");
  if (quiz) {
    var steps = quiz.querySelectorAll(".quiz-step"),
        bar = document.getElementById("qBar"),
        answers = {}, current = 1, TOTAL = 5;

    var show = function(n){
      current = n;
      steps.forEach(function(s){ s.hidden = parseInt(s.getAttribute("data-step"),10) !== n; });
      bar.style.width = Math.min(100, (n/TOTAL)*100) + "%";
      var active = quiz.querySelector('.quiz-step[data-step="'+n+'"]');
      var h = active.querySelector("h3");
      if (h) { h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); }
    };

    quiz.querySelectorAll(".opts").forEach(function(group){
      var key = group.getAttribute("data-key");
      group.querySelectorAll(".opt").forEach(function(opt){
        opt.addEventListener("click", function(){
          group.querySelectorAll(".opt").forEach(function(o){ o.setAttribute("aria-pressed","false"); });
          opt.setAttribute("aria-pressed","true");
          answers[key] = opt.getAttribute("data-val");
          var next = group.parentElement.querySelector(".q-next");
          if (next) next.disabled = false;
        });
      });
    });

    quiz.querySelectorAll(".q-next").forEach(function(btn){
      btn.addEventListener("click", function(){
        if (current < TOTAL) { show(current + 1); } else { buildResult(); show(6); }
      });
    });
    quiz.querySelectorAll(".quiz-back").forEach(function(btn){
      if (btn.id === "qRestart") return;
      btn.addEventListener("click", function(){ if(current > 1) show(current - 1); });
    });
    var restart = document.getElementById("qRestart");
    if (restart) restart.addEventListener("click", function(){
      answers = {};
      quiz.querySelectorAll(".opt").forEach(function(o){ o.setAttribute("aria-pressed","false"); });
      quiz.querySelectorAll(".q-next").forEach(function(b){ b.disabled = true; });
      show(1);
    });

    var LIB = {
      acne:    [["Medical acne consultation","Active acne is controlled medically before anything else. Expect an 8–12 week plan.","treatments/acne-treatment/index.html"],
                ["Salicylic or mandelic peel course","Reduces congestion and post-acne marks once inflammation settles.","treatments/index.html"],
                ["RF microneedling for scarring","Considered later, only after the skin has been clear for a few months.","treatments/index.html"]],
      marks:   [["Pigmentation & melasma assessment","We identify the pattern and depth first — treatment differs for each.","treatments/index.html"],
                ["Graded brightening peels","A staged course rather than one aggressive session, which is safer for brown skin.","treatments/index.html"],
                ["Prescribed home care & sun protection","This does most of the long-term work. Non-negotiable part of the plan.","treatments/index.html"]],
      aging:   [["Consultation for lines & laxity","We separate what's volume loss, what's muscle movement and what's skin quality.","treatments/index.html"],
                ["Botulinum toxin, used conservatively","For expression lines, keeping natural movement.","treatments/index.html"],
                ["RF skin tightening course","Gradual firming along the jawline and cheeks over 3–4 sessions.","treatments/index.html"]],
      hair:    [["Hair loss consultation with blood work","Thinning has causes worth finding before treating — thyroid, iron, ferritin, hormones.","treatments/index.html"],
                ["PRP course","4–6 monthly sessions using your own platelet-rich plasma.","treatments/index.html"],
                ["Medical hair plan","Topical or oral treatment alongside sessions, since PRP alone rarely holds results.","treatments/index.html"]],
      unwanted:[["Patch test & laser consultation","We confirm your skin type and settings before booking a course.","treatments/laser-hair-removal/index.html"],
                ["6–8 session laser course","Spaced 4–6 weeks apart, then occasional maintenance.","treatments/laser-hair-removal/index.html"],
                ["Underlying cause check","For facial hair, we look for hormonal causes rather than just treating the hair.","treatments/acne-treatment/index.html"]],
      dull:    [["HydraFacial","Immediate glow with no downtime — a good first step and safe before events.","treatments/hydrafacial/index.html"],
                ["Carbon laser facial","Useful for congested, oily skin as monthly maintenance.","treatments/index.html"],
                ["Skin rejuvenation plan","Combination protocol over 3 months for tone and texture.","treatments/index.html"]]
    };

    var buildResult = function(){
      var concern = answers.concern || "dull";
      var items = LIB[concern].slice();
      var title = document.getElementById("recTitle");
      var list = document.getElementById("recList");

      if (answers.goal === "event") {
        items.unshift(["Pre-event timing review","With an event coming up we avoid anything that peels or bruises close to the date, and plan backwards from it.","contact/index.html"]);
      }
      if (answers.type === "sensitive") {
        items.push(["Sensitivity patch test","Reactive skin gets a test session at lower settings before any course begins.","contact/index.html"]);
      }
      if (answers.history === "meds") {
        items.push(["Medication review","Recent isotretinoin or certain prescriptions change what's safe and when. Bring details to your consultation.","contact/index.html"]);
      }

      var names = {acne:"acne and breakouts", marks:"pigmentation and dark spots", aging:"lines and laxity",
                   hair:"hair thinning", unwanted:"unwanted hair", dull:"dullness and texture"};
      title.textContent = "A starting point for " + (names[concern] || "your skin");

      list.innerHTML = "";
      items.slice(0,4).forEach(function(it, i){
        var d = document.createElement("div");
        d.className = "rec-item";
        var num = document.createElement("span"); num.textContent = String(i+1);
        var body = document.createElement("div");
        var b = document.createElement("b"); b.textContent = it[0];
        var s = document.createElement("small"); s.textContent = it[1];
        body.appendChild(b); body.appendChild(s);
        d.appendChild(num); d.appendChild(body);
        list.appendChild(d);
      });

      var msg = "Hi, I completed the skin analysis on your website.%0A%0A"
        + "Skin type: " + (answers.type || "-") + "%0A"
        + "Main concern: " + (names[concern] || "-") + "%0A"
        + "Duration: " + (answers.duration || "-") + "%0A"
        + "Previous treatment: " + (answers.history || "-") + "%0A"
        + "Timeline: " + (answers.goal || "-") + "%0A%0A"
        + "I'd like to book a consultation.";
      document.getElementById("recWa").href = "https://wa.me/923021436060?text=" + msg;
      document.getElementById("recBook").href = "/contact?concern=" + encodeURIComponent(concern);

      /* analytics hook — wire to GA4 / Meta Pixel in production
         if (window.gtag) gtag('event','quiz_complete',{concern:concern}); */
    };
  }
})();
