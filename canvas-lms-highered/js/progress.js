function updateProgress() {
  const completed = JSON.parse(localStorage.getItem("completed")) || [];
  const total = modules.length;

  const percent = (completed.length / total) * 100;

  const bar = document.getElementById("progress-bar");
  if (bar) bar.style.width = percent + "%";
}

updateProgress();