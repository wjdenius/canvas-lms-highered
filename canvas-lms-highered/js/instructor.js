function getCompleted() {
  return JSON.parse(localStorage.getItem("completed")) || [];
}

// Simulated learner dataset (single-user prototype expanded to "class view")
const learners = [
  { id: 1, name: "Student A", completed: getCompleted() }
];

// COURSE OVERVIEW
function renderOverview() {
  const completed = getCompleted();
  const totalModules = modules.length;

  const completionRate = ((completed.length / totalModules) * 100).toFixed(1);

  document.getElementById("overview").innerHTML = `
    <p><strong>Total Modules:</strong> ${totalModules}</p>
    <p><strong>Completed Modules:</strong> ${completed.length}</p>
    <p><strong>Overall Completion Rate:</strong> ${completionRate}%</p>
  `;
}

// MODULE PERFORMANCE ANALYTICS
function renderModuleStats() {
  const completed = getCompleted();

  let html = "";

  modules.forEach((m, i) => {

    const status = completed.includes(i)
      ? "Completed"
      : "Incomplete";

    html += `
      <div class="module-card">
        <h3>${m.title}</h3>
        <p>Status: <strong>${status}</strong></p>
      </div>
    `;
  });

  document.getElementById("module-stats").innerHTML = html;
}

// LEARNER VIEW (SIMULATED LMS ROSTER)
function renderLearners() {
  let html = "";

  learners.forEach(l => {

    const completedCount = l.completed.length;
    const percent = ((completedCount / modules.length) * 100).toFixed(1);

    html += `
      <div class="learner-card">
        <h3>${l.name}</h3>
        <p>Modules Completed: ${completedCount}/${modules.length}</p>
        <p>Progress: ${percent}%</p>
      </div>
    `;
  });

  document.getElementById("learner-data").innerHTML = html;
}

// INIT
renderOverview();
renderModuleStats();
renderLearners();