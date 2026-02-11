
document.addEventListener("DOMContentLoaded", () => {
  const noBtn = document.getElementById("noBtn");
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");

  if (noBtn) {
    function moveNo(e) {
      e.preventDefault();
      const x = Math.random() * 70;
      const y = Math.random() * 60;
      noBtn.style.left = x + "%";
      noBtn.style.top = y + "px";
    }

    noBtn.addEventListener("mouseenter", moveNo);
    noBtn.addEventListener("mousedown", moveNo);
    noBtn.addEventListener("touchstart", moveNo);
    noBtn.addEventListener("click", moveNo);
  }

  let isPlaying = false;

  if (musicBtn && music) {
    musicBtn.addEventListener("click", () => {
      if (!isPlaying) {
        music.play();
        musicBtn.textContent = "🔇";
      } else {
        music.pause();
        musicBtn.textContent = "🔊";
      }
      isPlaying = !isPlaying;
    });
  }
});

function openLetter() {
  const envelope = document.querySelector(".envelope");
  const letter = document.getElementById("letter");
  const music = document.getElementById("bgMusic");

  envelope.style.display = "none";
  letter.classList.add("show");

  if (music) music.play();
}

function goToLetter() {
  const music = document.getElementById("bgMusic");
  if (music) music.pause();

  const hearts = ["💖", "💗", "💘", "💞", "💝", "❤️"];

  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.innerText = hearts[Math.floor(Math.random() * hearts.length)];

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = Math.random() * 100 + "vh";
    confetti.style.fontSize = Math.random() * 20 + 18 + "px";

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 1500);
  }

  setTimeout(() => {
    window.location.href = "letter.html";
  }, 1200);
}
// Floating emojis inside card
function createFloatingInside() {
  const container = document.querySelector(".inside-float");
  if (!container) return;

  const emojis = ["❤️", "💖", "💋", "🌹", "😘", "💘"];

  setInterval(() => {
    const span = document.createElement("span");
    span.className = "float-item";
    span.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    span.style.left = Math.random() * 90 + "%";
    span.style.fontSize = Math.random() * 15 + 18 + "px";
    span.style.animationDuration = (Math.random() * 3 + 4) + "s";

    container.appendChild(span);

    setTimeout(() => span.remove(), 7000);
  }, 500);
}

document.addEventListener("DOMContentLoaded", createFloatingInside);
document.querySelector(".letter").addEventListener("click", function(e) {

  const heart = document.createElement("div");
  heart.innerText = "💖";
  heart.style.position = "absolute";
  heart.style.left = e.offsetX + "px";
  heart.style.top = e.offsetY + "px";
  heart.style.fontSize = "24px";
  heart.style.animation = "burst 1s ease-out forwards";

  this.appendChild(heart);

  setTimeout(() => heart.remove(), 1000);
});


document.addEventListener("DOMContentLoaded", function () {

  const bgMusic = document.getElementById("letterMusic");
  const specialAudio = document.getElementById("specialAudio");

  if (!bgMusic || !specialAudio) return;

  specialAudio.addEventListener("play", function () {
    bgMusic.volume = 0.2;
  });

  specialAudio.addEventListener("pause", function () {
    bgMusic.volume = 1;
  });

  specialAudio.addEventListener("ended", function () {
    bgMusic.volume = 1;
  });

});

