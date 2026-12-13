(function () {
  "use strict";
  var S = window.SITE || { projects: [], experience: [], skills: [], levels: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function link(href, text, cls) {
    var a = el("a", cls, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var toggle = $("#theme");
  function isDark() {
    var t = root.dataset.theme;
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function paintToggle() {
    toggle.setAttribute("aria-pressed", String(isDark()));
    toggle.textContent = isDark() ? "Light mode" : "Dark mode";
  }
  toggle.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage may be blocked */ }
    paintToggle();
  });
  paintToggle();

  /* ---------- mobile menu ---------- */
  var menuBtn = $("#menu");
  var links = $("#links");
  menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- projects ---------- */
  var list = $("#project-list");
  var filterBox = $("#filters");
  var categories = ["All", "Ongoing"];
  S.projects.forEach(function (p) { if (categories.indexOf(p.category) < 0) categories.push(p.category); });

  function add(parent) {
    for (var i = 1; i < arguments.length; i++) parent.appendChild(arguments[i]);
    return parent;
  }
  /* illustrations (decorative examples, not real app output) */
  var demos = {
    trust: '<p class="box">Congratulations! You are <mark>selected without interview</mark>. <mark>Pay the fee today</mark> using <mark>this short link</mark>.</p>',
    code: '<pre class="box">nums = [4, 1, 3]\nprint(sorted(nums)[-1])</pre><p class="note">Prints the biggest number in the list.</p>',
    translate: '<p class="box">Hello, welcome</p><p class="box" lang="ta">வணக்கம், வரவேற்கிறோம்</p>',
    skin: '<p class="box">Skin photo, then quality check</p><p class="box">MobileNetV2 screening</p><p class="note">Grad-CAM and SHAP explanation</p>',
    forecast: '<p class="box">Grocery prices, bank transactions, unemployment, crude oil</p><p class="note">Inflation forecast</p>'
  };
  function cover(p) {
    var fig = el("div", "demo");
    if (p.image) {
      var img = el("img"); img.src = p.image; img.alt = "Screenshot of " + p.name; fig.appendChild(img);
    } else {
      fig.innerHTML = (demos[p.demo] || "") + '<small>Illustrative example</small>';
    }
    return fig;
  }
  /* small in-browser demos for the project pages (not the real apps) */
  function choice(box, labels, onPick) {
    var row = el("div", "row"), btns = [];
    labels.forEach(function (t, i) {
      var b = el("button", "pill", t); b.type = "button";
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        onPick(i);
      });
      btns.push(b); row.appendChild(b);
    });
    box.appendChild(row);
    return btns;
  }
  var tryIt = {
    trust: function (box) {
      var rules = [
        [/pay|fee|deposit|money|₹/i, "Asks for money"],
        [/today|urgent|immediately|within|hurry|last chance/i, "Pushes you to act fast"],
        [/without interview|no interview|guaranteed/i, "Promises something too easy"],
        [/won|winner|prize|lottery|congratulations/i, "Uses a prize or reward as bait"],
        [/bit\.ly|tinyurl|short link|http:\/\//i, "Has a hidden or unsafe link"],
        [/otp|password|pin\b|cvv|bank details/i, "Asks for private details"]
      ];
      var input = el("textarea"), out = el("div", "result");
      input.rows = 3; input.setAttribute("aria-label", "Message to check");
      input.value = "Congratulations! You are selected without interview. Pay the fee today.";
      function check() {
        var hits = rules.filter(function (r) { return r[0].test(input.value); });
        out.textContent = "";
        out.appendChild(el("strong", "", !input.value.trim() ? "Type a message to check it." :
          hits.length ? hits.length + " warning sign" + (hits.length > 1 ? "s" : "") + " found" : "No warning signs matched. That does not prove it is safe."));
        var ul = el("ul"); hits.forEach(function (h) { ul.appendChild(el("li", "", h[1])); }); out.appendChild(ul);
      }
      input.addEventListener("input", check);
      add(box, input, out); check();
    },
    code: function (box) {
      var samples = [
        ["Find the biggest", [["nums = [4, 1, 3]", "Makes a list of three numbers."], ["print(max(nums))", "Finds the biggest number and prints it: 4."]]],
        ["Loop", [["total = 0", "Starts a running total at zero."], ["for n in [2, 5]:", "Takes each number in the list, one at a time."], ["    total += n", "Adds that number to the total."], ["print(total)", "Prints the result: 7."]]],
        ["Function", [["def greet(name):", "Creates a reusable block called greet that takes a name."], ["    return 'Hi ' + name", "Sends back a greeting with the name added."], ["print(greet('Hari'))", "Calls the function and prints: Hi Hari."]]]
      ];
      var code = el("div", "code"), out = el("p", "result");
      var btns = choice(box, samples.map(function (s) { return s[0]; }), function (i) {
        code.textContent = ""; out.textContent = "Select a line to see what it does.";
        samples[i][1].forEach(function (line) {
          var b = el("button", "line", line[0]); b.type = "button";
          b.addEventListener("click", function () {
            Array.prototype.forEach.call(code.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
            out.textContent = line[1];
          });
          code.appendChild(b);
        });
      });
      add(box, code, out); btns[0].click();
    },
    translate: function (box) {
      var phrases = ["Hello", "Thank you", "Good morning"];
      var langs = [["Tamil", "ta-IN", ["வணக்கம்", "நன்றி", "காலை வணக்கம்"]], ["Hindi", "hi-IN", ["नमस्ते", "धन्यवाद", "सुप्रभात"]],
        ["French", "fr-FR", ["Bonjour", "Merci", "Bonjour"]], ["Spanish", "es-ES", ["Hola", "Gracias", "Buenos días"]]];
      var p = 0, l = 0, out = el("p", "result big");
      function draw() { out.textContent = langs[l][2][p]; out.lang = langs[l][1]; }
      var a1 = choice(box, phrases, function (i) { p = i; draw(); });
      var a2 = choice(box, langs.map(function (x) { return x[0]; }), function (i) { l = i; draw(); });
      box.appendChild(out);
      if (window.speechSynthesis) {
        var say = el("button", "btn btn-line btn-sm", "Listen"); say.type = "button";
        say.addEventListener("click", function () {
          var u = new SpeechSynthesisUtterance(out.textContent); u.lang = out.lang;
          speechSynthesis.cancel(); speechSynthesis.speak(u);
        });
        box.appendChild(say);
      }
      a1[0].click(); a2[0].click();
    },
    skin: function (box) {
      var next = ["The photo is rejected and you are asked to retake it.", "The photo is enhanced with AI, then sent to the model.", "The photo goes straight to the model."];
      var out = el("p", "result");
      var btns = choice(box, ["Poor photo", "Good photo", "Excellent photo"], function (i) { out.textContent = next[i]; });
      box.appendChild(out); btns[0].click();
    },
    forecast: function (box) {
      var items = [["Grocery prices", "Everyday food costs are a direct sign of rising prices."], ["Bank transactions", "Show how much people are spending."],
        ["Unemployment", "Affects how much money people have to spend."], ["Crude oil", "Changes fuel and transport costs, which reach most goods."]];
      var out = el("p", "result");
      var btns = choice(box, items.map(function (x) { return x[0]; }), function (i) { out.textContent = items[i][1]; });
      box.appendChild(out); btns[0].click();
    }
  };

  /* moving network behind the home hero */
  function network(canvas) {
    var ctx = canvas.getContext("2d"), host = document.documentElement, mouse = null, dots = [], w = 0, h = 0;
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function size() {
      w = canvas.width = host.clientWidth; h = canvas.height = innerHeight;
      dots = [];
      for (var i = 0; i < Math.min(75, w * h / 11000); i++)
        dots.push([Math.random() * w, Math.random() * h, (Math.random() - .5) * .4, (Math.random() - .5) * .4]);
    }
    function line(a, b, max, colour) {
      var d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (d > max) return;
      ctx.strokeStyle = colour + (1 - d / max) * .45 + ")";
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      dots.forEach(function (d, i) {
        if (!still) { d[0] += d[2]; d[1] += d[3]; }
        if (d[0] < 0 || d[0] > w) d[2] *= -1;
        if (d[1] < 0 || d[1] > h) d[3] *= -1;
        ctx.fillStyle = "rgba(168,191,227,.55)"; ctx.fillRect(d[0] - 1.5, d[1] - 1.5, 3, 3);
        for (var j = i + 1; j < dots.length; j++) line(d, dots[j], 110, "rgba(168,191,227,");
        if (mouse) line(d, mouse, 170, "rgba(217,180,108,");
      });
      if (!still) requestAnimationFrame(frame);
    }
    host.addEventListener("pointermove", function (e) { mouse = [e.clientX, e.clientY]; });
    host.addEventListener("pointerleave", function () { mouse = null; });
    window.addEventListener("resize", size);
    size(); frame();
  }

  function fact(label, text) {
    var p = el("p");
    p.appendChild(el("b", "", label + " "));
    p.appendChild(document.createTextNode(text));
    return p;
  }

  function projectRow(p) {
    var row = el("article", "proj");
    row.dataset.cat = p.category;
    row.appendChild(cover(p));

    var body = el("div", "proj-body");
    var head = el("div", "proj-head");
    head.appendChild(el("h3", "", p.name));
    head.appendChild(el("span", "badge " + (p.status === "Live" ? "live" : "wip"), p.status));
    body.appendChild(head);
    body.appendChild(el("p", "proj-sum", p.summary));
    var facts = el("div", "facts");
    facts.appendChild(fact("Problem.", p.problem));
    facts.appendChild(fact("What I built.", p.built));
    facts.appendChild(fact("Result.", p.result));
    body.appendChild(facts);

    var chips = el("ul", "chips");
    chips.setAttribute("aria-label", "Technologies used");
    p.stack.forEach(function (t) { chips.appendChild(el("li", "", t)); });
    body.appendChild(chips);

    var actions = el("div", "proj-links");
    if (p.live) actions.appendChild(link(p.live, "Open live app", "btn btn-primary btn-sm"));
    if (p.github) actions.appendChild(link(p.github, "View code on GitHub", "btn btn-ghost btn-sm"));
    if (actions.children.length) body.appendChild(actions);

    if (tryIt[p.demo]) {
      var play = el("div", "try"), more = el("button", "btn btn-ghost btn-sm", "Try the demo");
      more.type = "button"; more.setAttribute("aria-expanded", "false"); play.hidden = true;
      play.appendChild(el("p", "hint", "A small demo in this page. It is not the real app."));
      tryIt[p.demo](play);
      more.addEventListener("click", function () {
        play.hidden = !play.hidden;
        more.setAttribute("aria-expanded", String(!play.hidden));
        more.textContent = play.hidden ? "Try the demo" : "Close the demo";
      });
      actions.appendChild(more);
      if (!actions.parentNode) body.appendChild(actions);
      body.appendChild(play);
    }
    row.appendChild(body);
    return row;
  }

  S.projects.forEach(function (p) { list.appendChild(projectRow(p)); });

  categories.forEach(function (c, i) {
    var b = el("button", "chip-btn", c);
    b.type = "button";
    b.setAttribute("aria-pressed", String(i === 0));
    b.addEventListener("click", function () {
      filterBox.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      list.querySelectorAll(".proj").forEach(function (r) { r.hidden = !(c === "All" || (c === "Ongoing" ? r.querySelector(".badge.wip") : r.dataset.cat === c)); });
    });
    filterBox.appendChild(b);
  });

  /* ---------- experience ---------- */
  var xp = $("#xp-list");
  S.experience.forEach(function (x) {
    var row = el("li", "xp");
    var when = el("div", "xp-when");
    when.appendChild(el("span", "", x.period));
    if (x.current) when.appendChild(el("span", "badge live", "Current"));
    var what = el("div", "xp-what");
    what.appendChild(el("h3", "", x.role));
    what.appendChild(el("p", "xp-org", x.org));
    var ul = el("ul");
    (x.points || [x.text]).forEach(function (t) { ul.appendChild(el("li", "", t)); });
    what.appendChild(ul);
    row.appendChild(when);
    row.appendChild(what);
    xp.appendChild(row);
  });

  /* ---------- skills ---------- */
  var sk = $("#skill-list");
  S.skills.forEach(function (g) {
    var row = el("div", "sk");
    row.appendChild(el("h3", "", g.group));
    var ul = el("ul", "sk-items");
    g.items.forEach(function (it) {
      var li = el("li");
      var lvl = el("span", "lvl");
      lvl.dataset.l = it[1];
      lvl.setAttribute("role", "img");
      lvl.setAttribute("aria-label", S.levels[it[1]]);
      lvl.appendChild(el("i")); lvl.appendChild(el("i")); lvl.appendChild(el("i"));
      li.appendChild(lvl);
      li.appendChild(document.createTextNode(it[0]));
      ul.appendChild(li);
    });
    row.appendChild(ul);
    sk.appendChild(row);
  });
  var legend = $("#legend");
  [3, 2, 1].forEach(function (n) {
    var s = el("span", "legend-item");
    var lvl = el("span", "lvl");
    lvl.dataset.l = n;
    lvl.setAttribute("aria-hidden", "true");
    lvl.appendChild(el("i")); lvl.appendChild(el("i")); lvl.appendChild(el("i"));
    s.appendChild(lvl);
    s.appendChild(document.createTextNode(S.levels[n]));
    legend.appendChild(s);
  });


  /* ---------- chat box (Netlify Forms, no server needed) ---------- */
  var chatForm = $("#chat-form");
  var chatLog = $("#chat-log");
  function bubble(text, who) {
    chatLog.appendChild(el("p", "bubble " + who, text));
    chatLog.scrollTop = chatLog.scrollHeight;
  }
  if (chatForm && window.fetch && window.FormData) {
    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(chatForm);
      var msg = String(data.get("message") || "").trim();
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      if (!msg) return;
      var btn = chatForm.querySelector("button[type=submit]");
      btn.disabled = true;
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString()
      }).then(function (r) {
        if (!r.ok) throw new Error("send failed");
        bubble(msg, "me");
        bubble("Thanks " + name + "! Your message reached me. I will reply to " + email + " soon.", "them");
        chatForm.elements["message"].value = "";
      }).catch(function () {
        chatForm.submit();
      }).then(function () { btn.disabled = false; });
    });
  }

  /* ---------- highlight current section in the nav ---------- */
  if ("IntersectionObserver" in window) {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll("#links a[href^='#']"));
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- skills: show where each one is used ---------- */
  var alias = { "Google Gemini API": "Gemini API", "REST API design": "REST API", "Exploratory data analysis": "Data analysis" };
  var used = el("p", "used-box", "Select a skill to see which projects use it.");
  used.setAttribute("aria-live", "polite");
  sk.parentNode.insertBefore(used, sk);
  document.querySelectorAll(".sk-items li").forEach(function (li) {
    li.tabIndex = 0; li.setAttribute("role", "button");
    var name = li.textContent;
    function pick() {
      var found = S.projects.filter(function (p) { return p.stack.indexOf(alias[name] || name) > -1; }).map(function (p) { return p.name; });
      document.querySelectorAll(".sk-items li").forEach(function (x) { x.setAttribute("aria-pressed", String(x === li)); });
      used.textContent = name + ": " + (found.length ? "used in " + found.join(", ") : "no project on this page lists it") + ".";
    }
    li.addEventListener("click", pick);
    li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });

  /* ---------- certification filter ---------- */
  var certs = Array.prototype.slice.call(document.querySelectorAll(".certs li"));
  var cats = ["All"];
  certs.forEach(function (c) { if (cats.indexOf(c.dataset.cat) < 0) cats.push(c.dataset.cat); });
  cats.forEach(function (c, i) {
    var b = el("button", "chip-btn", c);
    b.type = "button"; b.setAttribute("aria-pressed", String(i === 0));
    b.addEventListener("click", function () {
      $("#cert-filters").querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      certs.forEach(function (li) { li.hidden = !(c === "All" || li.dataset.cat === c); });
    });
    $("#cert-filters").appendChild(b);
  });

  /* ---------- movement ---------- */
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  network($("#net"));

  var bar = $("#progress");
  window.addEventListener("scroll", function () {
    var max = root.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
  }, { passive: true });

  var typed = $("#typed"), words = ["cybersecurity", "data analytics", "AI/ML"];
  if (!still) {
    var w = 0, len = words[0].length, dir = -1;
    (function type() {
      len += dir;
      typed.textContent = words[w].slice(0, len);
      var wait = dir > 0 ? 90 : 45;
      if (dir > 0 && len === words[w].length) { dir = -1; wait = 1800; }
      else if (dir < 0 && len === 0) { dir = 1; w = (w + 1) % words.length; wait = 250; }
      setTimeout(type, wait);
    })();
  }

  if (!still && "IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        e.target.classList.add("in");
        var num = e.target.querySelector("[data-count]");
        if (!num || num.dataset.suffix) return;
        var end = parseFloat(num.dataset.count), start = null;
        requestAnimationFrame(function step(t) {
          start = start || t;
          var k = Math.min(1, (t - start) / 1100);
          num.textContent = (end * k).toFixed(2);
          if (k < 1) requestAnimationFrame(step);
        });
      });
    }, { threshold: .15 });
    document.querySelectorAll(".award, .certs li, .proj, .xp").forEach(function (x) { x.classList.add("reveal"); seen.observe(x); });
  }
})();
