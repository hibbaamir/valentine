// =========================
// ELEMENTS
// =========================
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const againBtn = document.getElementById("againBtn");
const btnArea = document.getElementById("btnArea");

const questionScreen = document.getElementById("questionScreen");
const resultScreen = document.getElementById("resultScreen");

const effectsLayer = document.getElementById("effectsLayer");

// Audio
const bgMusic = document.getElementById("bgMusic");
const fireworksSound = document.getElementById("fireworksSound");

let bgStarted = false;

// =========================
// NO BUTTON MESSAGES
// =========================
const noMessages = [
  "No 😶",
  "Wait... are you sure? 🥺",
  "Really? 😭",
  "Walid pls 😭",
  "BABE??? 😳",
  "Don’t do this 💔",
  "Pleaseeeee 😩",
  "I’ll cry fr 😭",
  "Okay I’m crying 😢",
  "Last chance 😤",
  "STOP 😭💘",
  "JUST SAY YES 😡❤️"
];

let noClickCount = 0;

// =========================
// MUSIC START (first click anywhere)
// =========================
async function startBackgroundMusic() {
  if (bgStarted) return;

  try {
    await bgMusic.play();
    bgStarted = true;
  } catch (e) {
    // blocked until user click (normal)
  }
}

document.addEventListener(
  "click",
  () => {
    startBackgroundMusic();
  },
  { once: true }
);

// =========================
// NO BUTTON MOVEMENT (WORKING)
// =========================
noBtn.style.transition = "left 220ms ease, top 220ms ease";

function resetNoButton() {
  noBtn.style.left = "50%";
  noBtn.style.top = "110px";
  noBtn.style.transform = "translateX(-50%)";
}

function moveNoButton() {
  const areaRect = btnArea.getBoundingClientRect();
  const btnW = noBtn.offsetWidth;
  const btnH = noBtn.offsetHeight;

  const padding = 8;

  const maxX = Math.max(0, areaRect.width - btnW - padding * 2);
  const maxY = Math.max(0, areaRect.height - btnH - padding * 2);

  const x = padding + Math.random() * maxX;
  const y = padding + Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
  noBtn.style.transform = "translate(0,0)";
}

resetNoButton();

// =========================
// NO CLICK
// =========================
noBtn.addEventListener("click", () => {
  noClickCount++;

  // Change text
  const msgIndex = Math.min(noClickCount, noMessages.length - 1);
  noBtn.textContent = noMessages[msgIndex];

  // Move away
  moveNoButton();

  // Grow YES
  const grow = 1 + Math.min(noClickCount * 0.08, 0.8);
  yesBtn.style.transform = `translateX(-50%) scale(${grow})`;
});

// =========================
// YES CLICK
// =========================
yesBtn.addEventListener("click", async () => {
  // Hide question screen
  questionScreen.classList.add("hidden");

  // Show final screen
  resultScreen.classList.remove("hidden");

  // Effects
  startHeartRain();
  startConfettiBurst();

  // Stop background music
  bgMusic.pause();
  bgMusic.currentTime = 0;

  // Play fireworks sound
  try {
    fireworksSound.currentTime = 0;
    await fireworksSound.play();
  } catch (e) {}
});

// =========================
// REPLAY
// =========================
againBtn.addEventListener("click", () => {
  // Stop fireworks
  fireworksSound.pause();
  fireworksSound.currentTime = 0;

  // Reset screens
  resultScreen.classList.add("hidden");
  questionScreen.classList.remove("hidden");

  // Reset button states
  noClickCount = 0;
  noBtn.textContent = "No 😶";
  resetNoButton();
  yesBtn.style.transform = "translateX(-50%) scale(1)";

  // Clear effects
  clearEffects();

  // Restart music
  bgMusic.currentTime = 0;
  bgMusic.play().catch(() => {});
});

// =========================
// EFFECTS
// =========================
let heartInterval = null;

function clearEffects() {
  if (heartInterval) clearInterval(heartInterval);
  effectsLayer.innerHTML = "";
}

// Hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "💖" : "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 16 + Math.random() * 32 + "px";
  heart.style.animationDuration = 2 + Math.random() * 2.6 + "s";

  effectsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 5200);
}

function startHeartRain() {
  clearEffects();

  for (let i = 0; i < 20; i++) createHeart();

  heartInterval = setInterval(createHeart, 90);

  setTimeout(() => {
    if (heartInterval) clearInterval(heartInterval);
  }, 6000);
}

// Confetti burst
function startConfettiBurst() {
  const colors = ["#FF2E75", "#FFCC00", "#00C2FF", "#FF6EC7", "#8DFF00"];

  for (let i = 0; i < 65; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    const size = 6 + Math.random() * 12;
    confetti.style.width = size + "px";
    confetti.style.height = size + "px";

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = 2.2 + Math.random() * 2.2 + "s";

    effectsLayer.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}
