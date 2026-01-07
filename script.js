(function () {
  const root = document.documentElement;
  const sidebar = document.getElementById("sidebar");
  const meetingList = document.getElementById("meetingList");
  const contentArea = document.getElementById("contentArea");
  const allMeetingsContainer = document.getElementById("allMeetingsContainer");
  const searchInput = document.getElementById("searchInput");
  const toggleTheme = document.getElementById("toggleTheme");
  const showAllBtn = document.getElementById("showAll");
  const collapseAllBtn = document.getElementById("collapseAll");

  // Theme toggle
  const currentTheme = localStorage.getItem("theme") || "dark";
  if (currentTheme === "light") root.setAttribute("data-theme", "light");
  toggleTheme.textContent = currentTheme === "light" ? "🌙" : "☀️";
  toggleTheme.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";
    root.setAttribute("data-theme", isLight ? "dark" : "light");
    localStorage.setItem("theme", isLight ? "dark" : "light");
    toggleTheme.textContent = isLight ? "☀️" : "🌙";
  });

  // Render sidebar list
  function renderSidebar(list) {
    meetingList.innerHTML = "";
    list.forEach(m => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#pertemuan-${m.id}`;
      a.textContent = `Pertemuan ${m.id}: ${m.title}`;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        renderSingle(m);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      li.appendChild(a);
      meetingList.appendChild(li);
    });
  }

  // Render single meeting
  function renderSingle(m) {
    allMeetingsContainer.innerHTML = "";
    contentArea.innerHTML = `
      <div class="hero">
        <img src="assets/img/banner.jpg" alt="Banner" />
        <div class="hero-text">
          <h2>Pertemuan ${m.id}: ${m.title}</h2>
          <p>${m.summary}</p>
          <ul class="hero-highlights">
            ${m.goals.map(g => `<li>${g}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="card" style="margin-top:12px">
        <h3>Demo</h3>
        ${renderDemo(m.demo)}
      </div>
    `;
  }

  // Render all meetings accordion
  function renderAllAccordion(list) {
    allMeetingsContainer.innerHTML = "";
    list.forEach(m => {
      const item = document.createElement("div");
      item.className = "ac-item";
      item.innerHTML = `
        <div class="ac-header" data-id="${m.id}">
          <h3>Pertemuan ${m.id}: ${m.title}</h3>
          <span class="badge">Tujuan: ${m.goals.length}</span>
        </div>
        <div class="ac-body" id="ac-body-${m.id}">
          <h4>Ringkasan</h4>
          <p>${m.summary}</p>
          <h4>Tujuan</h4>
          <ul>${m.goals.map(g => `<li>${g}</li>`).join("")}</ul>
          <h4>Demo</h4>
          ${renderDemo(m.demo)}
        </div>
      `;
      allMeetingsContainer.appendChild(item);
    });

    // Toggle accordion
    allMeetingsContainer.querySelectorAll(".ac-header").forEach(h => {
      h.addEventListener("click", () => {
        const id = h.getAttribute("data-id");
        const body = document.getElementById(`ac-body-${id}`);
        body.classList.toggle("open");
      });
    });
  }

  // Render demo block
  function renderDemo(demo) {
    if (!demo) return "<p>Tidak ada demo.</p>";
    if (demo.type === "html") {
      return `
        <pre><code>${escapeHtml(demo.code)}</code></pre>
        <div style="margin-top:8px">
          <button class="btn" onclick="runDemoHTML(\`${escapeBacktick(demo.code)}\`)">Jalankan Demo</button>
        </div>
      `;
    }
    if (demo.type === "js") {
      return `
        <pre><code>${escapeHtml(demo.code)}</code></pre>
        <div style="margin-top:8px">
          <button class="btn" onclick="runDemoJS(\`${escapeBacktick(demo.code)}\`)">Jalankan Demo</button>
        </div>
      `;
    }
    return "<p>Demo tidak dikenali.</p>";
  }

  // Helpers
  function escapeHtml(str) {
    return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  }
  function escapeBacktick(str) {
    return str.replace(/`/g, "\\`");
  }

  // Global demo runners
  window.runDemoHTML = function (code) {
    const w = window.open("", "_blank", "width=800,height=600");
    w.document.write(code);
    w.document.close();
  };
  window.runDemoJS = function (code) {
    try { eval(code); } catch (e) { alert("Error: " + e.message); }
  };

  // Search
  function filterMeetings(keyword) {
    const k = keyword.trim().toLowerCase();
    if (!k) return MEETINGS;
    return MEETINGS.filter(m =>
      m.title.toLowerCase().includes(k) ||
      m.summary.toLowerCase().includes(k) ||
      m.goals.join(" ").toLowerCase().includes(k)
    );
  }
  searchInput.addEventListener("input", () => {
    const filtered = filterMeetings(searchInput.value);
    renderSidebar(filtered);
    renderAllAccordion(filtered);
  });

  // Show all / collapse all
  showAllBtn.addEventListener("click", () => {
    allMeetingsContainer.querySelectorAll(".ac-body").forEach(b => b.classList.add("open"));
  });
  collapseAllBtn.addEventListener("click", () => {
    allMeetingsContainer.querySelectorAll(".ac-body").forEach(b => b.classList.remove("open"));
  });

  // Initial render
  renderSidebar(MEETINGS);
  renderAllAccordion(MEETINGS);
})();