
const $ = (id) => document.getElementById(id);

// ELEMENTS
const gift = $("gift");
const giftHint = $("giftHint");
const openGift = $("openGift");

const apology = $("apology");
const continueButton = $("continueButton");

const surprise = $("surprise");

const envelope = $("envelope");
const letterButton = $("letterButton");

const music = $("music");


const celebrateButton = $("celebrateButton");

// ============================
// GIFT INTERACTION
// ============================

let giftOpened = false;

function openPresent() {
  if (giftOpened) return;

  giftOpened = true;

  gift.classList.add("open");
  giftHint.textContent = "Your surprise is waiting! 💗";
  openGift.textContent = "Gift Unlocked! ✨";

  launchConfetti(100);

  setTimeout(() => {
    apology.classList.remove("hidden");
    apology.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 900);
}

gift.addEventListener("click", openPresent);
openGift.addEventListener("click", openPresent);

// ============================
// CONTINUE AFTER APOLOGY
// ============================

continueButton.addEventListener("click", () => {

  launchConfetti(100);

  surprise.classList.remove("hidden");

  surprise.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  setTimeout(() => {
    launchFireworks();
  }, 500);

});

// ============================
// LETTER
// ============================

let letterOpened = false;

letterButton.addEventListener("click", () => {

  letterOpened = !letterOpened;

  envelope.classList.toggle("open", letterOpened);

  letterButton.textContent = letterOpened
    ? "Close My Letter 💌"
    : "Open My Letter 💌";

  if (letterOpened) {
    launchConfetti(40);
  }

});

// ============================
// MUSIC
// ============================


// ============================
// BACKGROUND MUSIC - AUTO PLAY
// ============================

let musicStarted = false;

music.volume = 0.5;
music.loop = true;

// Coba putar musik ketika website dibuka
window.addEventListener("load", () => {

  music.play()
    .then(() => {
      musicStarted = true;
      console.log("Background music started ♡");
    })
    .catch(() => {
      console.log("Waiting for user interaction...");
    });

});

// Jika autoplay diblokir browser,
// musik akan mulai setelah pengunjung berinteraksi.
async function startMusic() {

  if (musicStarted) return;

  try {

    await music.play();

    musicStarted = true;

    console.log("Background music started ♡");

    document.removeEventListener("click", startMusic);
    document.removeEventListener("touchstart", startMusic);
    document.removeEventListener("keydown", startMusic);

  } catch (error) {

    console.log("Music playback waiting...");

  }

}

document.addEventListener("click", startMusic);
document.addEventListener("touchstart", startMusic);
document.addEventListener("keydown", startMusic);


// ============================
// CANVAS
// ============================

const canvas = $("celebration");
const ctx = canvas.getContext("2d");

let confetti = [];
let fireworks = [];
let animationId = null;

function resizeCanvas() {

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// ============================
// CONFETTI
// ============================

function launchConfetti(amount = 100) {

  const colors = [
    "#ff91cb",
    "#c3a1ff",
    "#8ddcff",
    "#ffe49c",
    "#ffffff"
  ];

  for (let i = 0; i < amount; i++) {

    confetti.push({

      x: Math.random() * innerWidth,
      y: -20 - Math.random() * 100,

      vx: (Math.random() - .5) * 7,
      vy: Math.random() * 5 + 2,

      size: Math.random() * 7 + 3,
      rotation: Math.random() * 360,

      color: colors[
        Math.floor(Math.random() * colors.length)
      ],

      life: 180

    });

  }

  startAnimation();

}

// ============================
// FIREWORKS
// ============================

function createFirework(x, y) {

  const colors = [
    "#ff91cb",
    "#c3a1ff",
    "#8ddcff",
    "#ffe49c",
    "#ffffff"
  ];

  const color = colors[
    Math.floor(Math.random() * colors.length)
  ];

  for (let i = 0; i < 55; i++) {

    const angle = Math.PI * 2 * i / 55;
    const speed = Math.random() * 4 + 1.5;

    fireworks.push({

      x,
      y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      color,
      alpha: 1,
      size: Math.random() * 3 + 1

    });

  }

  startAnimation();

}

function launchFireworks() {

  createFirework(innerWidth * .25, innerHeight * .3);

  setTimeout(() => {
    createFirework(innerWidth * .75, innerHeight * .25);
  }, 300);

  setTimeout(() => {
    createFirework(innerWidth * .5, innerHeight * .2);
  }, 650);

  setTimeout(() => {
    createFirework(innerWidth * .35, innerHeight * .4);
  }, 1000);

}

// ============================
// ANIMATION LOOP
// ============================

function animate() {

  ctx.clearRect(0, 0, innerWidth, innerHeight);

  confetti.forEach(p => {

    p.x += p.vx;
    p.y += p.vy;

    p.vy += .04;
    p.rotation += 5;
    p.life--;

    ctx.save();

    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);

    ctx.globalAlpha = Math.min(1, p.life / 35);
    ctx.fillStyle = p.color;

    ctx.fillRect(
      -p.size / 2,
      -p.size / 2,
      p.size,
      p.size * 1.7
    );

    ctx.restore();

  });

  confetti = confetti.filter(
    p => p.life > 0 && p.y < innerHeight + 50
  );

  fireworks.forEach(p => {

    p.x += p.vx;
    p.y += p.vy;

    p.vx *= .985;
    p.vy *= .985;
    p.vy += .045;

    p.alpha -= .012;

    ctx.save();

    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = p.color;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

  });

  fireworks = fireworks.filter(p => p.alpha > 0);

  if (confetti.length || fireworks.length) {
    animationId = requestAnimationFrame(animate);
  } else {
    animationId = null;
  }

}

function startAnimation() {

  if (!animationId) {
    animationId = requestAnimationFrame(animate);
  }

}

// ============================
// GRAND FINALE
// ============================

celebrateButton.addEventListener("click", () => {

  launchConfetti(250);
  launchFireworks();

  celebrateButton.textContent =
    "You Deserve All The Happiness! 💗";

  setTimeout(() => {

    celebrateButton.textContent =
      "Let's Celebrate Again! 🎉";

  }, 3500);

});

// ============================
// 3D CARD EFFECT
// ============================

const card = document.querySelector(".birthday-card");

if (card) {

  card.addEventListener("pointermove", e => {

    if (e.pointerType === "touch") return;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (rect.height / 2 - y) / 15;
    const rotateY = (x - rect.width / 2) / 15;

    card.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  });

  card.addEventListener("pointerleave", () => {

    card.style.transform = "rotateX(0) rotateY(0)";

  });

}

// ============================
// FLOATING STARS
// ============================

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion) {

  function createFloatingStar() {

    const star = document.createElement("div");

    star.textContent = Math.random() > .5 ? "♡" : "✦";

    star.style.position = "fixed";
    star.style.left = Math.random() * 100 + "vw";
    star.style.bottom = "-30px";
    star.style.color = "#ffaddd";
    star.style.fontSize = Math.random() * 20 + 12 + "px";
    star.style.opacity = ".5";
    star.style.pointerEvents = "none";
    star.style.zIndex = "1";
    star.style.transition = "transform 7s linear, opacity 7s";

    document.body.appendChild(star);

    requestAnimationFrame(() => {

      star.style.transform =
        `translateY(-${innerHeight + 100}px) rotate(180deg)`;

      star.style.opacity = "0";

    });

    setTimeout(() => star.remove(), 7200);

  }

  setInterval(createFloatingStar, 1200);

}

console.log("Made with love for Maxine ♡");
console.log("From aurelioord");
