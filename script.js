const BROTHER_CONFIG = {
  brotherName: "Saket",
  senderName: "Your Brother: Piyush Garg",
  ageTurning: "Special",
  tagline: "To the best brother, Pizza Lover, and Cricket Paglu.",
  musicFile: "assets/song.mp3",
    songs: [
    {
      title: "🎂 Happy Birthday - Diljit Dosanjh",
      file: "assets/song2.mp4",
      volume : 0.4
    },
    {
      title: "🎂 Happy Birthday Song - 1",
      file : "assets/song1.mp4",
      volume : 0.15
    },
    {
      title: "🔥 For A Reason - Karan Aujla",
      file: "assets/song3.mp4",
      volume : 0.4
    },
  ],

  photos: [
    {
      src: "assets/2.jpeg",
      caption: "Photo Session with the Birthday Star 📸"
    },
    {
      src: "assets/6.jpeg",
      caption: "Pizza Party Vibes 🍕"
    },
    {
      src: "assets/7.jpeg",
      caption: "Junior Saket in action! 🐅"
    },
    {
      src: "assets/3.jpeg",
      caption: "Unstoppable vibes 😎"
    },
    {
      src: "assets/4.jpeg",
      caption: "Captain Cool on the cricket pitch 🏏"
    },
    {
      src: "assets/1.jpeg",
      caption: "Best sibling duo 🤝"
    }
  ],
  letterParagraphs: [
    "Happy Birthday Saket! May God Bless you with everything you want in ur great life and to make your family Happy and Proud of you. May you have a great year ahead and all your dreams come true.",
    "From our crazy childhood matches to all the laughs we share today, you've always been more than just my brother—you're my best friend.",
    "May this new year brings you the TOP success✨, good health, and every single thing you've been wishing and waiting for. Have the happiest birthday SAKET!",
    "Lot's of love and wishes from your Brother ❤️"
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  document.title = `Happy Birthday ${BROTHER_CONFIG.brotherName}! 🏏🎉`;
  document.getElementById("nav-name").textContent = BROTHER_CONFIG.brotherName.toUpperCase();
  document.getElementById("hero-name").textContent = BROTHER_CONFIG.brotherName + "!";
  document.getElementById("hero-age").textContent = `${BROTHER_CONFIG.ageTurning} INNINGS`;
  document.getElementById("hero-tagline").textContent = BROTHER_CONFIG.tagline;
  document.getElementById("letter-greeting").textContent = `Dear ${BROTHER_CONFIG.brotherName},`;
  document.getElementById("sender-name").textContent = BROTHER_CONFIG.senderName;
  document.getElementById("footer-name").textContent = BROTHER_CONFIG.brotherName;


  const galleryGrid = document.getElementById("gallery-grid");
  BROTHER_CONFIG.photos.forEach((photo, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.innerHTML = `
      <div class="photo-wrapper">
        <img src="${photo.src}" alt="Memory ${index + 1}"
             onerror="this.src='https://placehold.co{index + 1}'" />
      </div>
      <div class="photo-caption">${photo.caption}</div>
    `;
    galleryGrid.appendChild(card);
  });

  const cardsGrid = document.getElementById("flip-cards-grid");
  BROTHER_CONFIG.flipCards.forEach((item) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-front">
          <div class="card-icon">${item.icon}</div>
          <h3>${item.frontTitle}</h3>
          <small style="color:#cbd5e1; margin-top:6px;">Tap to flip ↻</small>
        </div>
        <div class="flip-back">
          <p>${item.backText}</p>
        </div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    cardsGrid.appendChild(card);
  });

  const letterBody = document.getElementById("letter-body");
  BROTHER_CONFIG.letterParagraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });
});

// Ad-Free Local MP3/MP4 Audio Player Controller
const overlay = document.getElementById("intro-overlay");
const startBtn = document.getElementById("start-btn");
const songSelect = document.getElementById("song-select");
const musicBtn = document.getElementById("music-btn");
const bgMusic = document.getElementById("bg-music");
let isPlaying = false;

if (songSelect && BROTHER_CONFIG.songs) {
  BROTHER_CONFIG.songs.forEach((song, index) => {
    const opt = document.createElement("option");
    opt.value = index; // Index store karein taaki file aur volume dono mil sakein
    opt.textContent = song.title;
    if (index === 0) opt.selected = true;
    songSelect.appendChild(opt);
  });

  // Load first song & its custom volume by default
  bgMusic.src = BROTHER_CONFIG.songs[0].file;
  bgMusic.volume = BROTHER_CONFIG.songs[0].volume ?? 0.4;

  // Switch song & apply its particular volume when dropdown changes
  songSelect.addEventListener("change", () => {
    const selectedSong = BROTHER_CONFIG.songs[songSelect.value];
    bgMusic.src = selectedSong.file;
    bgMusic.volume = selectedSong.volume ?? 0.4;
    bgMusic.play().then(() => {
      isPlaying = true;
      musicBtn.textContent = "⏸️ Pause";
    }).catch(() => {
      isPlaying = false;
      musicBtn.textContent = "🎵 Play";
    });
  });
}

startBtn.addEventListener("click", () => {
  overlay.classList.add("hidden");
  launchConfetti(160);
  bgMusic.play().then(() => {
    isPlaying = true;
    musicBtn.textContent = "⏸️ Pause";
  }).catch(() => {
    musicBtn.textContent = "🎵 Play";
  });
});

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = "🎵 Play";
  } else {
    bgMusic.play();
    musicBtn.textContent = "⏸️ Pause";
  }
  isPlaying = !isPlaying;
});


document.getElementById("confetti-btn").addEventListener("click", () => launchConfetti(160));

const cake = document.getElementById("birthday-cake");
const flame = document.getElementById("candle-flame");
const wishStatus = document.getElementById("wish-status");
const relightBtn = document.getElementById("relight-btn");

cake.addEventListener("click", () => {
  if (!flame.classList.contains("out")) {
    flame.classList.add("out");
    wishStatus.textContent = `🎉 Woohoo! Happy Birthday ${BROTHER_CONFIG.brotherName}! May all your wishes come true!`;
    relightBtn.classList.remove("hidden");
    launchConfetti(180);
  }
});

relightBtn.addEventListener("click", () => {
  flame.classList.remove("out");
  wishStatus.textContent = "🔥 Flame is lit! Tap the candle to blow it ...";
  relightBtn.classList.add("hidden");
});

let runs = 0;
let balls = 6;
const target = 18;
const runsDisplay = document.getElementById("runs-display");
const ballsDisplay = document.getElementById("balls-display");
const pitchEmoji = document.getElementById("pitch-emoji");
const commentaryText = document.getElementById("commentary-text");
const shotControls = document.getElementById("shot-controls");
const resetGameBtn = document.getElementById("reset-game-btn");

document.querySelectorAll(".shot-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (balls <= 0 || runs >= target) return;

    const risk = btn.dataset.risk;
    balls--;
    let scored = 0;
    let emoji = "🏏";
    let msg = "";

    const roll = Math.random();
    if (risk === "safe") {
      scored = roll < 0.7 ? 2 : 4;
      emoji = scored === 4 ? "🔥" : "🏃";
      msg = scored === 4 ? "Lovely COVER DRIVE! Four runs!" : "Quick running between the wickets! 2 runs.";
    } else if (risk === "medium") {
      if (roll < 0.2) {
        scored = 0;
        emoji = "😅";
        msg = "Swing and a miss! Dot ball!";
      } else {
        scored = 4;
        emoji = "💥";
        msg = "WHAT A PULL SHOT!! Pulled straight to the boundary for FOUR!";
      }
    } else {
      if (roll < 0.35) {
        scored = 0;
        emoji = "🤫";
        msg = "Dropped at the boundary! Lucky escape, 0 runs!";
      } else {
        scored = 6;
        emoji = "🚀";
        msg = "MASSIVE HELICOPTER SIX! Out of the stadium!!";
      }
    }

    runs += scored;
    runsDisplay.textContent = runs;
    ballsDisplay.textContent = balls;
    pitchEmoji.textContent = emoji;
    commentaryText.textContent = msg;

    if (runs >= target) {
      pitchEmoji.textContent = "🏆";
      commentaryText.textContent = `VICTORY! ${BROTHER_CONFIG.brotherName} chases down ${target} runs like a true champion!`;
      endGame();
      launchConfetti(200);
    } else if (balls === 0) {
      pitchEmoji.textContent = "👏";
      commentaryText.textContent = `Great effort! Finished on ${runs} runs. Still, Man of the Match today!`;
      endGame();
    }
  });
});

function endGame() {
  shotControls.classList.add("hidden");
  resetGameBtn.classList.remove("hidden");
}

resetGameBtn.addEventListener("click", () => {
  runs = 0;
  balls = 6;
  runsDisplay.textContent = runs;
  ballsDisplay.textContent = balls;
  pitchEmoji.textContent = "🏏";
  commentaryText.textContent = "Fresh over! Pick your opening shot!";
  shotControls.classList.remove("hidden");
  resetGameBtn.classList.add("hidden");
});

const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(count = 100) {
  const colors = ["#ffb703", "#ff4d6d", "#2ec4b6", "#ffffff", "#3a86ff"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 100,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: (Math.random() - 0.5) * 4,
      angle: Math.random() * 360,
      spin: (Math.random() - 0.5) * 10
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, idx) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.angle += p.spin;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.angle * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();

    if (p.y > canvas.height + 20) particles.splice(idx, 1);
  });
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

// Interactive Envelope Reveal
const envelopeCover = document.getElementById("envelope-cover");
const letterCard = document.getElementById("letter-card");
const envelopeName = document.getElementById("envelope-name");

if (envelopeName) {
  envelopeName.textContent = BROTHER_CONFIG.brotherName;
}

if (envelopeCover && letterCard) {
  envelopeCover.addEventListener("click", () => {
    envelopeCover.classList.add("opening");
    launchConfetti(140);
    setTimeout(() => {
      envelopeCover.style.display = "none";
      letterCard.classList.remove("letter-hidden");
      letterCard.classList.add("letter-reveal");
    }, 450);
  });
}

/* ==========================================================================
   💨 FEATURE 2: BLOW OUT CANDLE USING PHONE / LAPTOP MICROPHONE
   ========================================================================== */
const micBlowBtn = document.getElementById("mic-blow-btn");
let micListening = false;

if (micBlowBtn) {
  micBlowBtn.addEventListener("click", async () => {
    if (flame.classList.contains("out")) {
      alert("Candle is already blown out! Click 'Relight Candle' first.");
      return;
    }
    if (micListening) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micListening = true;
      micBlowBtn.textContent = "🌬️ Listening... Blow into Mic!";
      wishStatus.textContent = "💨 Blow air towards your phone/laptop mic now!";

      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      function detectBlow() {
        if (!micListening || flame.classList.contains("out")) {
          stream.getTracks().forEach((track) => track.stop());
          audioCtx.close();
          micListening = false;
          micBlowBtn.textContent = "💨 Blow Using Mic";
          return;
        }

        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const averageVolume = sum / dataArray.length;

        // If loud blow/air sound detected, extinguish the candle!
        if (averageVolume > 55) {
          flame.classList.add("out");
          wishStatus.textContent = `🎉 Woohoo! Happy Birthday ${BROTHER_CONFIG.brotherName}! May all your wishes come true!`;
          relightBtn.classList.remove("hidden");
          launchConfetti(200);
          for (let i = 0; i < 10; i++) setTimeout(spawnBalloon, i * 200);

          stream.getTracks().forEach((track) => track.stop());
          audioCtx.close();
          micListening = false;
          micBlowBtn.textContent = "💨 Blow Using Mic";
          return;
        }

        requestAnimationFrame(detectBlow);
      }

      detectBlow();
    } catch (err) {
      wishStatus.textContent = "⚠️ Mic permission blocked—just tap the flame to blow it out!";
      micBlowBtn.textContent = "💨 Blow Using Mic";
    }
  });
}













// --- Cosmic 3-Star Treasure Hunt ---
(function initCosmicHunt() {
  const step1 = document.getElementById('hunt-step-1');
  const step2 = document.getElementById('hunt-step-2');
  const step3 = document.getElementById('hunt-step-3');
  const huntBox = document.getElementById('hunt-box');
  const revealBox = document.getElementById('constellation-reveal');
  if (!step1 || !huntBox || !revealBox) return;

  // Sync name with BROTHER_CONFIG if available
  const nameEl = document.getElementById('constellation-name');
  if (nameEl && typeof BROTHER_CONFIG !== 'undefined' && BROTHER_CONFIG.name) {
    nameEl.textContent = BROTHER_CONFIG.name.toUpperCase();
  }

  // Step 1: Clue Buttons
  const clueBtns = document.querySelectorAll('.clue-btn');
  const feedback = document.getElementById('clue-feedback');
  clueBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.correct === 'true') {
        document.getElementById('star-node-1').classList.add('unlocked');
        document.getElementById('star-line-1').classList.add('active');
        feedback.textContent = '★ Star 1 Unlocked! Moving to next clue...';
        setTimeout(() => {
          step1.classList.remove('active');
          step2.classList.add('active');
        }, 650);
      } else {
        btn.classList.add('wrong');
        feedback.textContent = 'Not quite! Think about food & bro time 😄';
      }
    });
  });

  // Step 2: Frequency Slider
  const slider = document.getElementById('star-slider');
  const sliderVal = document.getElementById('slider-val');
  let step2Done = false;
  slider.addEventListener('input', () => {
    sliderVal.textContent = `${slider.value}%`;
    if (Number(slider.value) === 100 && !step2Done) {
      step2Done = true;
      document.getElementById('star-node-2').classList.add('unlocked');
      document.getElementById('star-line-2').classList.add('active');
      setTimeout(() => {
        step2.classList.remove('active');
        step3.classList.add('active');
      }, 550);
    }
  });

  // Step 3: Hold for 1.8 Seconds to Reveal
  const holdBtn = document.getElementById('hold-star-btn');
  const holdFill = document.getElementById('hold-fill');
  let holdTimer = null;
  let progress = 0;

  const startHold = (e) => {
    e.preventDefault();
    if (holdTimer) return;
    holdTimer = setInterval(() => {
      progress += 5;
      holdFill.style.width = `${Math.min(progress, 100)}%`;
      if (progress >= 100) {
        clearInterval(holdTimer);
        holdTimer = null;
        document.getElementById('star-node-3').classList.add('unlocked');
        setTimeout(() => {
          huntBox.style.display = 'none';
          revealBox.classList.remove('hidden');
          if (typeof launchConfetti === 'function') {
            launchConfetti(400);
          }
        }, 350);
      }
    }, 50);
  };

  const cancelHold = () => {
    if (progress < 100) {
      clearInterval(holdTimer);
      holdTimer = null;
      progress = 0;
      holdFill.style.width = '0%';
    }
  };

  holdBtn.addEventListener('mousedown', startHold);
  holdBtn.addEventListener('touchstart', startHold, { passive: false });
  window.addEventListener('mouseup', cancelHold);
  window.addEventListener('touchend', cancelHold);
})();


// --- Floating Scroll Reminder Logic ---
(function initScrollReminder() {
  const reminder = document.getElementById('scroll-reminder');
  if (!reminder) return;

  // Click karne par thoda neeche smooth scroll kare
  reminder.addEventListener('click', () => {
    window.scrollBy({ top: window.innerHeight * 0.75, behavior: 'smooth' });
  });

  // Page ke end ke paas pahunchte hi hide ho jaaye
  window.addEventListener('scroll', () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 250;
    reminder.classList.toggle('hide', nearBottom);
  });
})();
