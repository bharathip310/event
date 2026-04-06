let teams = 0;
let participants = 0;

/* ELEMENTS */
const regForm = document.getElementById("regForm");
const successBox = document.getElementById("successBox");
const successMsg = document.getElementById("successMsg");
const progressBar = document.getElementById("progressBar");
const previewText = document.getElementById("previewText");

const inputs = regForm.querySelectorAll("input, textarea");

/* PROGRESS + LIVE PREVIEW */
inputs.forEach(input => {
  input.addEventListener("input", () => {
    let filled = 0;
    inputs.forEach(i => { if (i.value.trim() !== "") filled++; });

    progressBar.style.width = (filled / inputs.length) * 100 + "%";

    previewText.innerHTML = `
      <b>College:</b> ${college.value || "-"}<br>
      <b>Team:</b> ${teamName.value || "-"}<br>
      <b>Leader:</b> ${leader.value || "-"}<br>
      <b>Members:</b> ${memberNames.value || "-"}
    `;
  });
});

/* REGISTER */
regForm.addEventListener("submit", e => {
  e.preventDefault();

  teams++;
  participants += parseInt(members.value);

  animateCount("teamCount", teams);
  animateCount("participantCount", participants);

  successMsg.innerHTML = `
    <b>${teamName.value}</b><br>
    ${college.value}<br>
    Registered Successfully 🚀
  `;

  successBox.style.display = "block";
  regForm.reset();
  progressBar.style.width = "0%";
  previewText.innerHTML = "";
});

/* CLOSE SUCCESS */
function closeSuccess() {
  successBox.style.display = "none";
}

/* COUNTER ANIMATION */
function animateCount(id, end) {
  let start = 0;
  const el = document.getElementById(id);
  const interval = setInterval(() => {
    start++;
    el.innerText = start;
    if (start >= end) clearInterval(interval);
  }, 30);
}

/* REVEAL ON SCROLL */
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 120) {
      el.classList.add("active");
    }
  });
});

/* COUNTDOWN */
const eventDate = new Date("March 15, 2026 09:00:00").getTime();
setInterval(() => {
  const diff = eventDate - new Date().getTime();
  if (diff > 0) {
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    countdown.innerText = `${d}d ${h}h ${m}m ${s}s`;
  }
}, 1000);
