const progressBar = document.getElementById("timeProgress");
const slider = document.getElementById("timeSlider");

let isUserInteracting = false;
let timeout;

// ===== 🌅 UPDATE UI =====
function updateUIByTime(hours, percentage) {
  progressBar.style.width = percentage + "%";

  let greeting = "";
  let bg = "";

  if (hours >= 5 && hours < 12) {
    greeting = "Good Morning 🌅";
    bg = "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')";
  } else if (hours >= 12 && hours < 17) {
    greeting = "Good Afternoon ☀️";
    bg = "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')";
  } else if (hours >= 17 && hours < 20) {
    greeting = "Good Evening 🌇";
    bg = "url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63')";
  } else {
    greeting = "Good Night 🌙";
    bg = "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d')";
  }

  document.getElementById("greeting").innerText = greeting;
  document.body.style.backgroundImage = bg;
}

// ===== ⏱ AUTO REAL TIME =====
function autoTimeUpdate() {
  if (isUserInteracting) return;

  // ✅ FORCE INDIA TIME
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
  );

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  const percentage = (totalSeconds / 86400) * 100;

  updateUIByTime(hours, percentage);

  // ✅ Indian format (AM/PM)
  document.getElementById("timeText").innerText = now.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    },
  );

  slider.value = percentage;
}

setInterval(autoTimeUpdate, 1000);

// ===== 🎚 SLIDER CONTROL =====
slider.addEventListener("input", function () {
  isUserInteracting = true;

  const percentage = this.value;

  const totalSeconds = (percentage / 100) * 86400;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  updateUIByTime(hours, percentage);

  document.getElementById("timeText").innerText =
    `${hours % 12 || 12}:${minutes.toString().padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;

  clearTimeout(timeout);

  timeout = setTimeout(() => {
    isUserInteracting = false;
  }, 2000);
});

// ==========================
// 💰 PRICING CALCULATOR
// ==========================
document.getElementById("subtotal").addEventListener("input", function () {
  const total = parseFloat(this.value) || 0;

  let discount = total > 5000 ? total * 0.1 : 0;
  let final = total - discount;

  document.getElementById("original").innerText = total.toFixed(2);
  document.getElementById("discount").innerText = discount.toFixed(2);
  document.getElementById("final").innerText = final.toFixed(2);
});
