(function () {
  const PROGRESS_KEY = "codecore_progress_v2";
  const THEME_KEY = "codecore_theme_v2";

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}"); }
    catch { return {}; }
  }
  function saveProgress(obj) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(obj)); } catch {}
  }

  function applyTheme(mode) {
    if (mode === "light") document.body.classList.add("light");
    else document.body.classList.remove("light");
  }
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");

  window.toggleTheme = function () {
    const isLight = document.body.classList.toggle("light");
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  };

  window.resetAllProgress = function () {
    if (confirm("Reset all saved progress across every language?")) {
      localStorage.removeItem(PROGRESS_KEY);
      location.reload();
    }
  };

  // Escape HTML safely
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Home page initializer
  window.initHome = function () {
    const counts = { html: 4, css: 4, javascript: 4, json: 4, python: 4, csharp: 4, cpp: 4 };
    const prog = loadProgress();
    let totalDone = 0, totalLessons = 0;

    Object.keys(counts).forEach((key) => {
      const doneList = Array.isArray(prog[key]) ? prog[key] : [];
      const done = doneList.length;
      const max = counts[key];
      totalDone += done;
      totalLessons += max;

      const elText = document.getElementById("prog-text-" + key);
      const elBar = document.getElementById("prog-bar-" + key);
      if (elText) elText.textContent = done + " / " + max + " lessons";
      if (elBar) elBar.style.width = Math.round((done / max) * 100) + "%";
    });

    const overallText = document.getElementById("overall-text");
    const overallBar = document.getElementById("overall-bar");
    if (overallText) overallText.textContent = totalDone + " / " + totalLessons + " completed";
    if (overallBar) overallBar.style.width = Math.round((totalDone / totalLessons) * 100) + "%";
  };

  // Course page initializer
  window.initCourse = function (course) {
    let activeLevel = "All";
    let activeIdx = 0;

    const listEl = document.getElementById("lesson-list");
    const mainEl = document.getElementById("lesson-main");
    const progText = document.getElementById("course-prog-text");
    const progBar = document.getElementById("course-prog-bar");

    function getDone() {
      const p = loadProgress();
      return Array.isArray(p[course.id]) ? p[course.id] : [];
    }
    function toggleDone(id) {
      const p = loadProgress();
      const set = new Set(Array.isArray(p[course.id]) ? p[course.id] : []);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      p[course.id] = Array.from(set);
      saveProgress(p);
      updateProgressUI();
      renderSidebar();
      renderLesson();
    }

    function updateProgressUI() {
      const done = getDone().length;
      const total = course.lessons.length;
      if (progText) progText.textContent = done + " / " + total + " done";
      if (progBar) progBar.style.width = Math.round((done / total) * 100) + "%";
    }

    function getFiltered() {
      if (activeLevel === "All") return course.lessons.map((l, i) => ({ l, i }));
      return course.lessons
        .map((l, i) => ({ l, i }))
        .filter((x) => x.l.level === activeLevel);
    }

    function renderSidebar() {
      const doneSet = new Set(getDone());
      const items = getFiltered();
      listEl.innerHTML = "";
      items.forEach(({ l, i }) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.className = "lesson-item" + (i === activeIdx ? " active" : "");
        btn.innerHTML =
          '<span><span class="lesson-level">' + esc(l.level) + "</span>" +
          esc((i + 1) + ". " + l.title) + "</span>" +
          '<span class="check-dot">' + (doneSet.has(l.id) ? "✓" : "") + "</span>";
        btn.onclick = () => {
          activeIdx = i;
          renderSidebar();
          renderLesson();
        };
        li.appendChild(btn);
        listEl.appendChild(li);
      });
    }

    function renderLesson() {
      const lesson = course.lessons[activeIdx];
      if (!lesson) return;
      const doneSet = new Set(getDone());
      const isDone = doneSet.has(lesson.id);

      let html = '<div class="lesson-card">';
      html += '<div class="lesson-head">';
      html += '<div><span class="badge">' + esc(lesson.level) + '</span>';
      html += '<h1>' + esc((activeIdx + 1) + ". " + lesson.title) + '</h1></div>';
      html += '<button class="btn ' + (isDone ? "" : "btn-primary") + '" id="mark-done-btn">' +
              (isDone ? "✓ Completed" : "Mark Complete") + "</button>";
      html += "</div>";

      // Mental Model
      html += '<div class="section-box"><h3>Mental Model — How to Think About It</h3><p>' +
              esc(lesson.mentalModel) + "</p></div>";

      // Annotated Code
      html += '<div><h3 style="font-size:0.95rem;margin-bottom:8px;">Annotated Code (click any line to understand why it exists)</h3>';
      html += '<div class="code-lines" id="code-lines"></div>';
      html += '<div class="line-explain" id="line-explain">Tap a line above to see its exact purpose.</div></div>';

      // Misconception
      html += '<div class="section-box misconception-box"><h3>' + esc(lesson.misconceptionTitle) +
              "</h3><p>" + esc(lesson.misconception) + "</p></div>";

      // Interactive Lab or Code-Tracing Quiz
      if (course.labType === "html" || course.labType === "css") {
        html += '<div class="section-box"><h3>Live Playground</h3>';
        html += '<textarea class="lab-input" id="lab-input">' + esc(lesson.starterCode) + "</textarea>";
        html += '<div class="lab-actions"><button class="btn btn-primary btn-sm" id="run-lab-btn">Run Preview</button>' +
                '<button class="btn btn-sm" id="reset-lab-btn">Reset Code</button></div>';
        html += '<iframe class="lab-preview" id="lab-preview" sandbox="allow-scripts"></iframe></div>';
      } else if (course.labType === "js") {
        html += '<div class="section-box"><h3>Live JavaScript Runner</h3>';
        html += '<textarea class="lab-input" id="lab-input">' + esc(lesson.starterCode) + "</textarea>";
        html += '<div class="lab-actions"><button class="btn btn-primary btn-sm" id="run-lab-btn">Run JS</button>' +
                '<button class="btn btn-sm" id="reset-lab-btn">Reset Code</button></div>';
        html += '<pre class="lab-output" id="lab-output">Click "Run JS" to see console.log output.</pre></div>';
      } else if (course.labType === "json") {
        html += '<div class="section-box"><h3>Live JSON Validator &amp; Formatter</h3>';
        html += '<textarea class="lab-input" id="lab-input">' + esc(lesson.starterCode) + "</textarea>";
        html += '<div class="lab-actions"><button class="btn btn-primary btn-sm" id="run-lab-btn">Validate &amp; Format</button>' +
                '<button class="btn btn-sm" id="reset-lab-btn">Reset JSON</button></div>';
        html += '<pre class="lab-output" id="lab-output">Click "Validate & Format" to check syntax.</pre></div>';
      } else {
        // Quiz mode (Python, C#, C++)
        html += '<div class="section-box"><h3>Code-Tracing Check</h3>';
        html += "<p>" + esc(lesson.quiz.question) + "</p>";
        html += '<div class="quiz-options" id="quiz-options"></div>';
        html += '<div class="quiz-feedback" id="quiz-feedback"></div></div>';
      }

      // Prev / Next nav
      html += '<div class="lesson-nav">';
      html += '<button class="btn" id="prev-btn"' + (activeIdx === 0 ? " disabled" : "") + ">← Previous</button>";
      html += '<button class="btn btn-primary" id="next-btn"' +
              (activeIdx === course.lessons.length - 1 ? " disabled" : "") + ">Next →</button>";
      html += "</div></div>";

      mainEl.innerHTML = html;

      // Wire mark complete
      document.getElementById("mark-done-btn").onclick = () => toggleDone(lesson.id);

      // Wire annotated lines
      const linesWrap = document.getElementById("code-lines");
      const explainEl = document.getElementById("line-explain");
      lesson.lines.forEach((item, idx) => {
        const b = document.createElement("button");
        b.className = "code-line-btn" + (idx === 0 ? " selected" : "");
        b.innerHTML = '<span class="line-num">' + (idx + 1) + '</span><span class="line-code">' +
                      esc(item.code) + "</span>";
        b.onclick = () => {
          linesWrap.querySelectorAll(".code-line-btn").forEach((el) => el.classList.remove("selected"));
          b.classList.add("selected");
          explainEl.textContent = item.note;
        };
        linesWrap.appendChild(b);
      });
      if (lesson.lines[0]) explainEl.textContent = lesson.lines[0].note;

      // Wire lab / quiz
      if (course.labType === "html" || course.labType === "css") {
        const inp = document.getElementById("lab-input");
        const frame = document.getElementById("lab-preview");
        const run = () => { frame.srcdoc = inp.value; };
        document.getElementById("run-lab-btn").onclick = run;
        document.getElementById("reset-lab-btn").onclick = () => { inp.value = lesson.starterCode; run(); };
        run();
      } else if (course.labType === "js") {
        const inp = document.getElementById("lab-input");
        const out = document.getElementById("lab-output");
        document.getElementById("run-lab-btn").onclick = () => {
          const logs = [];
          const fakeConsole = { log: (...args) => logs.push(args.map((a) => typeof a === "object" ? JSON.stringify(a) : String(a)).join(" ")) };
          try {
            const fn = new Function("console", inp.value);
            fn(fakeConsole);
            out.style.color = "#a3be8c";
            out.textContent = logs.length ? logs.join("\n") : "(Finished with no console.log output)";
          } catch (err) {
            out.style.color = "#ef4444";
            out.textContent = "Error: " + err.message;
          }
        };
        document.getElementById("reset-lab-btn").onclick = () => { inp.value = lesson.starterCode; };
      } else if (course.labType === "json") {
        const inp = document.getElementById("lab-input");
        const out = document.getElementById("lab-output");
        document.getElementById("run-lab-btn").onclick = () => {
          try {
            const parsed = JSON.parse(inp.value);
            out.style.color = "#a3be8c";
            out.textContent = "Valid JSON!\n\n" + JSON.stringify(parsed, null, 2);
          } catch (err) {
            out.style.color = "#ef4444";
            out.textContent = "Invalid JSON: " + err.message;
          }
        };
        document.getElementById("reset-lab-btn").onclick = () => { inp.value = lesson.starterCode; };
      } else if (lesson.quiz) {
        const qWrap = document.getElementById("quiz-options");
        const qFb = document.getElementById("quiz-feedback");
        lesson.quiz.options.forEach((opt, i) => {
          const b = document.createElement("button");
          b.className = "quiz-opt";
          b.textContent = opt;
          b.onclick = () => {
            qWrap.querySelectorAll(".quiz-opt").forEach((el) => el.classList.remove("correct", "wrong"));
            if (i === lesson.quiz.answer) {
              b.classList.add("correct");
              qFb.textContent = "Correct! " + lesson.quiz.explain;
            } else {
              b.classList.add("wrong");
              qFb.textContent = "Not quite — trace each line again and try another option.";
            }
          };
          qWrap.appendChild(b);
        });
      }

      // Wire prev / next
      document.getElementById("prev-btn").onclick = () => { if (activeIdx > 0) { activeIdx--; renderSidebar(); renderLesson(); } };
      document.getElementById("next-btn").onclick = () => { if (activeIdx < course.lessons.length - 1) { activeIdx++; renderSidebar(); renderLesson(); } };
    }

    // Wire level pills
    document.querySelectorAll("[data-level]").forEach((pill) => {
      pill.onclick = () => {
        document.querySelectorAll("[data-level]").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeLevel = pill.getAttribute("data-level");
        const filtered = getFiltered();
        if (filtered.length && !filtered.some((x) => x.i === activeIdx)) {
          activeIdx = filtered[0].i;
        }
        renderSidebar();
        renderLesson();
      };
    });

    updateProgressUI();
    renderSidebar();
    renderLesson();
  };
})();
