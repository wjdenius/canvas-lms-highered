function loadModules() {
  const list = document.getElementById("module-list");
  const completed = JSON.parse(localStorage.getItem("completed")) || [];

  list.innerHTML = "";

  modules.forEach((m, i) => {
    const unlocked = i === 0 || completed.includes(i - 1);
    const done = completed.includes(i);

    const li = document.createElement("li");

    li.innerHTML = `
      <a href="module.html?id=${i}" class="${unlocked ? '' : 'locked'}">
        ${done ? "✅" : unlocked ? "📖" : "🔒"} ${m.title}
      </a>
    `;

    list.appendChild(li);
  });
}

loadModules();

// module page logic
if (window.location.pathname.includes("module.html")) {
  const id = new URLSearchParams(window.location.search).get("id");
  const module = modules[id];

  document.getElementById("title").textContent = module.title;

  document.getElementById("objectives").innerHTML =
    "<h3>Objectives</h3><ul>" +
    module.objectives.map(o => `<li>${o}</li>`).join("") +
    "</ul>";

  document.getElementById("content").innerHTML =
    `<p>${module.content}</p>`;

  document.getElementById("take-quiz").onclick = () => {
    window.location.href = `quiz.html?id=${id}`;
  };
}