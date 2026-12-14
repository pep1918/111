// ============================================================
// PENGATURAN MUDAH (Ubah sesuai nama & pesan kamu di sini)
// ============================================================
const CONFIG = {
  herName: "Triana Afifa",
  hisName: "aku", // Ganti dengan nama panggilanmu jika ingin
  officialDate: "14 Desember 2026",
  whatsappNumber: "", // Opsional: isi misal "6281234567890" agar tombol WA langsung menuju chat-mu
  youtubeVideoId: "Q4HyYE_cEo8", // Green Day - Last Night on Earth (https://youtu.be/Q4HyYE_cEo8)
  letterParagraphs: [
    "Sebenernya aku bingung mau mulai dari mana. Ada banyak hal yang pengin aku sampaikan, tapi entah kenapa rasanya susah banget buat ngomong langsung ke kamu. Mungkin karena aku orangnya gengsian dan takut ditolak juga awkwkwk.",
    "Sebelum ngomong lebih jauh, aku mau bilang terima kasih karena selama ini kamu udah nemenin aku. Terima kasih buat semua obrolan, cerita, candaan, dan waktu yang udah kamu luangkan. Aku mungkin nggak selalu bilang, tapi aku seneng banget bisa kenal dan punya banyak cerita sama kamu.",
    "Jujur, awalnya aku nggak pernah kepikiran kalau akhirnya bisa punya perasaan seperti ini. Tapi makin lama kita dekat, aku justru makin seneng sama kehadiran kamu. Hal sederhana seperti ngobrol sama kamu atau sekadar tahu kabar kamu aja udah bisa bikin hariku lebih menyenangkan.",
    "Aku juga nggak tahu kapan tepatnya mulai suka sama kamu. Yang jelas, sekarang aku sadar kalau aku pengin lebih dari sekadar jadi teman ngobrol kamu. Aku pengin lebih dekat, lebih mengenal kamu, dan punya lebih banyak waktu buat menghabiskan hari bersama.",
    "Aku nggak tahu kamu punya perasaan yang sama atau nggak, tapi setidaknya kali ini aku mau memberanikan diri buat jujur. Aku suka sama kamu, Triana. Dan kalau kamu juga punya keinginan yang sama, aku pengin kita jalanin hubungan ini bersama. Aku ingin ada di samping kamu, bukan cuma saat semuanya menyenangkan, tapi juga saat kamu lagi nggak baik-baik saja.",
    "Jadi, daripada aku terus-terusan cuma jadi orang yang diam-diam suka sama kamu..."
  ]
};

// ============================================================
// INISIALISASI NAMA & TANGGAL
// ============================================================
function applyConfig() {
  document.title = `Untuk Kamu, ${CONFIG.herName} ♡`;
  document.querySelectorAll(".her-name").forEach((el) => {
    el.textContent = CONFIG.herName;
  });
  document.querySelectorAll(".his-name").forEach((el) => {
    el.textContent = CONFIG.hisName;
  });

  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());

  const letterDateEl = document.getElementById("letter-date");
  const officialDateEl = document.getElementById("official-date");
  if (letterDateEl) letterDateEl.textContent = CONFIG.officialDate || formattedDate;
  if (officialDateEl) officialDateEl.textContent = CONFIG.officialDate || formattedDate;
}

// ============================================================
// MUSIK LATAR: YOUTUBE (Q4HyYE_cEo8) + FALLBACK WEB AUDIO API
// ============================================================
class RomanticAudio {
  constructor() {
    this.ytPlayer = null;
    this.ytReady = false;
    this.ytFailed = false;
    this.pendingStart = false;
    this.useYoutube = false;
    this.ctx = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.timer = null;
    this.step = 0;

    // Fallback melodi piano "Last Night on Earth" (jika offline / YouTube diblokir)
    this.score = [
      [554.37, 220.0, 420],
      [493.88, 220.0, 420],
      [440.0, 220.0, 620],
      [440.0, 207.65, 360],
      [329.63, 207.65, 360],
      [369.99, 185.0, 420],
      [440.0, 185.0, 720],
      [369.99, 146.83, 420],
      [329.63, 146.83, 420],
      [277.18, 146.83, 420],
      [329.63, 146.83, 820],
      [554.37, 220.0, 420],
      [493.88, 220.0, 420],
      [440.0, 220.0, 620],
      [440.0, 207.65, 360],
      [329.63, 207.65, 360],
      [369.99, 185.0, 420],
      [440.0, 185.0, 820],
      [587.33, 146.83, 420],
      [554.37, 146.83, 420],
      [493.88, 164.81, 420],
      [440.0, 164.81, 420],
      [369.99, 220.0, 380],
      [440.0, 220.0, 380],
      [493.88, 185.0, 380],
      [554.37, 185.0, 480],
      [493.88, 146.83, 420],
      [440.0, 146.83, 950]
    ];

    this.initYouTubeAPI();
  }

  initYouTubeAPI() {
    window.onYouTubeIframeAPIReady = () => {
      if (!window.YT || !window.YT.Player) {
        this.ytFailed = true;
        return;
      }
      this.ytPlayer = new window.YT.Player("yt-player", {
        height: "200",
        width: "200",
        videoId: CONFIG.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: CONFIG.youtubeVideoId,
          playsinline: 1,
          rel: 0
        },
        events: {
          onReady: () => {
            this.ytReady = true;
            if (this.pendingStart) {
              this.playYouTube();
            }
          },
          onError: () => {
            this.ytFailed = true;
            if (this.pendingStart && !this.useYoutube) {
              this.startFallbackPiano();
            }
          }
        }
      });
    };

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.onerror = () => {
      this.ytFailed = true;
      if (this.pendingStart) {
        this.startFallbackPiano();
      }
    };
    document.head.appendChild(tag);
  }

  playYouTube() {
    if (!this.ytPlayer || !this.ytReady) return;
    this.useYoutube = true;
    this.ytPlayer.setVolume(70);
    if (this.isMuted) {
      this.ytPlayer.mute();
    } else {
      this.ytPlayer.unMute();
    }
    this.ytPlayer.playVideo();
  }

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.pendingStart = true;

    if (this.ytReady && !this.ytFailed) {
      this.playYouTube();
    } else if (this.ytFailed) {
      this.startFallbackPiano();
    } else {
      // Jika YouTube API masih loading, tunggu sebentar lalu fallback bila belum siap
      setTimeout(() => {
        if (!this.useYoutube && !this.ytReady) {
          this.startFallbackPiano();
        }
      }, 2500);
    }
  }

  async startFallbackPiano() {
    if (this.ctx || this.useYoutube) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }
    this.scheduleNextNote();
  }

  scheduleNextNote() {
    if (!this.isPlaying || this.useYoutube || !this.ctx) return;
    const [melodyFreq, bassFreq, duration] = this.score[this.step % this.score.length];
    if (!this.isMuted) {
      this.playPianoNote(melodyFreq, 0.055, 1.35);
      this.playPianoNote(bassFreq, 0.025, 1.6);
    }
    this.step++;
    this.timer = setTimeout(() => this.scheduleNextNote(), duration);
  }

  playPianoNote(freq, peakGain, releaseSec) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const oscWarm = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    oscWarm.type = "sine";
    oscWarm.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + releaseSec);

    osc.connect(gain);
    oscWarm.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    oscWarm.start(now);
    osc.stop(now + releaseSec + 0.05);
    oscWarm.stop(now + releaseSec + 0.05);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.useYoutube && this.ytPlayer && this.ytReady) {
      if (this.isMuted) {
        this.ytPlayer.mute();
      } else {
        this.ytPlayer.unMute();
      }
    }
    return this.isMuted;
  }
}

const bgAudio = new RomanticAudio();

// ============================================================
// NAVIGASI STAGE
// ============================================================
function goToStage(stageId) {
  document.querySelectorAll(".stage").forEach((stage) => {
    stage.classList.remove("active");
  });
  const target = document.getElementById(stageId);
  if (target) {
    target.classList.add("active");
  }

  document.body.classList.remove("twilight-mode", "celebration-mode");
  if (stageId === "stage-question") {
    document.body.classList.add("twilight-mode");
    ambientSystem.setMode("stars");
  } else if (stageId === "stage-celebration") {
    document.body.classList.add("celebration-mode");
    ambientSystem.setMode("celebration");
  } else {
    ambientSystem.setMode("petals");
  }
}

// ============================================================
// STAGE 1: AMPLOP
// ============================================================
function setupEnvelopeStage() {
  const envelope = document.getElementById("envelope");
  const trigger = document.getElementById("envelope-trigger");
  const openBtn = document.getElementById("open-envelope-btn");
  const musicBtn = document.getElementById("music-toggle");
  let opened = false;

  const openEnvelope = () => {
    if (opened) return;
    opened = true;
    envelope.classList.add("opened");
    openBtn.disabled = true;
    openBtn.textContent = "Membuka...";

    bgAudio.start();
    musicBtn.classList.remove("hidden");

    setTimeout(() => {
      goToStage("stage-reasons");
    }, 1100);
  };

  openBtn.addEventListener("click", openEnvelope);
  trigger.addEventListener("click", openEnvelope);
  trigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  musicBtn.addEventListener("click", () => {
    const muted = bgAudio.toggleMute();
    musicBtn.classList.toggle("muted", muted);
    document.getElementById("music-label").textContent = muted ? "Musik: Mati" : "Last Night on Earth";
  });
}

// ============================================================
// STAGE 2: KARTU ALASAN
// ============================================================
function setupReasonsStage() {
  const cards = document.querySelectorAll(".memory-card");
  cards.forEach((card) => {
    const toggle = () => card.classList.toggle("flipped");
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  document.getElementById("to-letter-btn").addEventListener("click", () => {
    goToStage("stage-letter");
    startLetterTypewriter();
  });
}

// ============================================================
// STAGE 3: SURAT CINTA (TYPEWRITER)
// ============================================================
let typewriterRunning = false;

function startLetterTypewriter() {
  if (typewriterRunning) return;
  typewriterRunning = true;

  const target = document.getElementById("typed-letter");
  const signature = document.getElementById("letter-signature");
  const nextBtn = document.getElementById("to-question-btn");

  target.textContent = "";
  signature.classList.remove("visible");
  nextBtn.classList.add("hidden");

  const fullText = CONFIG.letterParagraphs.join("\n\n");
  let idx = 0;

  function typeChar() {
    if (idx < fullText.length) {
      target.textContent += fullText.charAt(idx);
      idx++;
      const delay = fullText.charAt(idx - 1) === "\n" ? 260 : 28;
      setTimeout(typeChar, delay);
    } else {
      typewriterRunning = false;
      signature.classList.add("visible");
      setTimeout(() => {
        nextBtn.classList.remove("hidden");
      }, 450);
    }
  }

  typeChar();
}

function setupLetterStage() {
  document.getElementById("to-question-btn").addEventListener("click", () => {
    goToStage("stage-question");
  });
}

// ============================================================
// STAGE 4: PERTANYAAN & TOMBOL MENGHINDAR
// ============================================================
function setupQuestionStage() {
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const teaseMsg = document.getElementById("no-tease-msg");

  const teaseLines = [
    "Yakin mau pilih itu?",
    "Coba pikirin lagi dulu ya.",
    "Kayaknya tombol yang satunya lebih pas.",
    "Aku serius lho ini.",
    "Pilih 'Iya, aku mau' aja ya."
  ];

  let dodgeCount = 0;

  const dodgeNoButton = (e) => {
    if (e && e.type === "touchstart") {
      e.preventDefault();
    }
    dodgeCount++;

    const maxX = Math.min(140, window.innerWidth * 0.28);
    const maxY = 70;
    const randX = (Math.random() * 2 - 1) * maxX;
    const randY = (Math.random() * 2 - 1) * maxY;

    const noScale = Math.max(0.65, 1 - dodgeCount * 0.06);
    noBtn.style.transform = `translate(${randX}px, ${randY}px) scale(${noScale})`;

    const yesScale = Math.min(1.38, 1 + dodgeCount * 0.07);
    yesBtn.style.transform = `scale(${yesScale})`;

    teaseMsg.textContent = teaseLines[(dodgeCount - 1) % teaseLines.length];
  };

  noBtn.addEventListener("mouseenter", dodgeNoButton);
  noBtn.addEventListener("touchstart", dodgeNoButton, { passive: false });
  noBtn.addEventListener("click", dodgeNoButton);

  yesBtn.addEventListener("click", () => {
    goToStage("stage-celebration");
  });
}

// ============================================================
// STAGE 5: CELEBRATION & WHATSAPP REPLY
// ============================================================
function setupCelebrationStage() {
  const waBtn = document.getElementById("reply-wa-btn");
  const replayBtn = document.getElementById("replay-btn");

  waBtn.addEventListener("click", () => {
    const message = encodeURIComponent(
      `Iya, aku mau. — ${CONFIG.herName}`
    );
    const url = CONFIG.whatsappNumber
      ? `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`
      : `https://wa.me/?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  replayBtn.addEventListener("click", () => {
    // Reset state
    document.getElementById("envelope").classList.remove("opened");
    const openBtn = document.getElementById("open-envelope-btn");
    openBtn.disabled = false;
    openBtn.textContent = "Buka Suratnya";

    document.querySelectorAll(".memory-card").forEach((c) => c.classList.remove("flipped"));
    const noBtn = document.getElementById("no-btn");
    const yesBtn = document.getElementById("yes-btn");
    noBtn.style.transform = "";
    yesBtn.style.transform = "";
    document.getElementById("no-tease-msg").textContent = "";

    goToStage("stage-envelope");
  });
}

// ============================================================
// AMBIENT CANVAS (KELOPAK BUNGA, BINTANG, & KONFETI HATI)
// ============================================================
class AmbientCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.mode = "petals";
    this.particles = [];
    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.initParticles();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  setMode(newMode) {
    this.mode = newMode;
    this.initParticles();
  }

  initParticles() {
    const count = this.mode === "celebration" ? 34 : this.mode === "stars" ? 65 : 24;
    this.particles = Array.from({ length: count }, () => this.createParticle(true));
  }

  createParticle(randomY = false) {
    const w = this.canvas.width;
    const h = this.canvas.height;
    if (this.mode === "stars") {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 2.2 + 0.8,
        alpha: Math.random(),
        delta: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1)
      };
    }

    const colors =
      this.mode === "celebration"
        ? ["#c98a92", "#e2bfc4", "#8c3b4a", "#d6b89c", "#f3e5dc"]
        : ["#f4a5b8", "#f7c1cc", "#e88ca3", "#ffdde5"];

    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -20,
      size: this.mode === "celebration" ? Math.random() * 6 + 5 : Math.random() * 8 + 6,
      speedY: this.mode === "celebration" ? Math.random() * 1.2 + 0.65 : Math.random() * 1.1 + 0.5,
      speedX: Math.random() * 0.9 - 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: Math.random() * 0.025 - 0.0125,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  animate() {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (this.mode === "stars") {
        p.alpha += p.delta;
        if (p.alpha <= 0.15 || p.alpha >= 1) p.delta *= -1;
        ctx.fillStyle = `rgba(255, 235, 242, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.4;
        p.angle += p.spin;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.y > canvas.height + 24) {
          this.particles[i] = this.createParticle(false);
        }
      }
    }

    requestAnimationFrame(() => this.animate());
  }
}

// ============================================================
// BOOTSTRAP
// ============================================================
const ambientSystem = new AmbientCanvas("ambient-canvas");

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  setupEnvelopeStage();
  setupReasonsStage();
  setupLetterStage();
  setupQuestionStage();
  setupCelebrationStage();
});
