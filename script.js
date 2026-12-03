const openButton = document.getElementById("openInvite");
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");

openButton.addEventListener("click", () => {
  intro.classList.remove("active");
  invitation.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Engagement date: 13 December 2026, 12:00 PM India Standard Time.
// Change the hour below if the family confirms a different event time.
const eventDate = new Date("2026-12-13T12:00:00+05:30").getTime();

function updateCountdown() {
  const remaining = eventDate - Date.now();
  if (remaining <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p class="welcome">The celebration day is here! We look forward to welcoming you.</p>';
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);
