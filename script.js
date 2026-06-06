/* ==========================================
   CONFIGURABLE DATA SYSTEM
   Feel free to modify the values below to personalize the website!
   ========================================== */
const CONFIG = {
  girlfriendName: "My Princess", // Your girlfriend's name
  anniversaryDate: "2022-06-06",   // Anniversary date (YYYY-MM-DD) to calculate days together
  
  // Custom timeline events
  timelineEvents: [
    {
      date: "oct 6, 2023",
      title: "The First Hello",
      desc: "The exact moment when i saw you and made my courage to talk to you with too fear. A simple conversation that changed our lives forever, sparking a connection that felt like written in the stars.",
      icon: "fa-comments"
    },
    {
      date: "12 April, 2026",
      title: "Our First Date",
      desc: "Sitting across from you, hearing your laugh for the first time in person. The butterflies in my stomach were so loud, but your smile made the whole park disappear.",
      icon: "fa-mug-hot"
    },
    {
      date: "November 23, 2023",
      title: "When It Became 'Us'",
      desc: "Sitting with you in Library and seeing your eyes light up made me feel warmer than I'd ever been.",
      icon: "fa-heart"
    },
    {
      date: "February 14, 2025",
      title: "Our Every Day is a Valentine",
      desc: "Celebrating our love together. You surprised me with your beautiful smile, and I realized that every day with you is a celebration.",
      icon: "fa-gift"
    },
    {
      date: "April 12, 2026",
      title: "Our First Big Adventure",
      desc: "Exploring new places together, collecting memories and taking photos we will cherish forever. Getting lost with you is better than being found anywhere else.",
      icon: "fa-plane"
    }
  ],

  // Jar of Hearts: reasons why you love her
  reasons: [
    "The way your eyes sparkle when you talk about things you love.",
    "Your beautiful, contagious laugh that brightens up my darkest days.",
    "How incredibly kind and compassionate you are to everyone around you.",
    "The way you hold my hand, making me feel completely safe and loved.",
    "How you remember the tiniest details about things I've said.",
    "Your strength and how you inspire me to be a better person every single day.",
    "The silly faces you make just to make me smile.",
    "How cozy it feels to hug you and hear your heartbeat.",
    "Your endless patience and support, even when things get tough.",
    "The fact that you are my best friend and my true love all in one."
  ],

  // Love Letter content
  loveLetter: `To my favorite person in the entire world,

Every single day I spend with you feels like a beautiful dream I never want to wake up from. From the quiet mornings to the late-night laughs, you've filled my life with a kind of joy I didn't know existed. 

Thank you for being my anchor, my confidante, and my constant source of happiness. You make the ordinary feel extraordinary. I love you more than words, code, or constellations could ever express.

Yours forever,
Isa`
};

/* ==========================================
   GLOBAL UTILITIES & INITS
   ========================================== */
document.addEventListener("DOMContentLoaded", () => {
  // GSAP ScrollTrigger plugin activation
  gsap.registerPlugin(ScrollTrigger);

  initCursor();
  initBackgroundCanvas();
  initGateway();
  initMusicBox();
  initDaysCounter();
  renderTimeline();
  initReasonsJar();
  initFlowerGarden();
  initLoveLetter();
});

/* ==========================================
   CUSTOM CURSOR
   ========================================== */
function initCursor() {
  const dot = document.getElementById("cursor-dot");
  const follower = document.getElementById("cursor-follower");
  
  if (!dot || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Quick movement for the inner dot
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });
  
  // Smooth lerp movement for outer follower circle
  function updateFollower() {
    let dx = mouseX - followerX;
    let dy = mouseY - followerY;
    
    followerX += dx * 0.15;
    followerY += dy * 0.15;
    
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;
    
    requestAnimationFrame(updateFollower);
  }
  updateFollower();
  
  // Hover and clicking interactions
  const clickables = document.querySelectorAll("button, a, .glass-jar, #wax-seal, .close-modal");
  
  clickables.forEach(elem => {
    elem.addEventListener("mouseenter", () => {
      dot.classList.add("hovering");
      follower.classList.add("hovering");
    });
    
    elem.addEventListener("mouseleave", () => {
      dot.classList.remove("hovering");
      follower.classList.remove("hovering");
    });
  });
  
  window.addEventListener("mousedown", () => {
    dot.classList.add("clicking");
    follower.classList.add("clicking");
  });
  
  window.addEventListener("mouseup", () => {
    dot.classList.remove("clicking");
    follower.classList.remove("clicking");
  });
}

/* ==========================================
   BACKGROUND CANVAS (SPARKLES & ROSE PETALS)
   ========================================== */
let globalSpeedMultiplier = 1.0; // Dynamic warp transition speed multiplier

function initBackgroundCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const maxParticles = 100;
  
  // Particle classes
  class Sparkle {
    constructor() {
      this.reset();
    }
    
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.5;
      this.opacity = Math.random() * 0.5 + 0.2;
      this.fadeSpeed = Math.random() * 0.01 + 0.005;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = -(Math.random() * 0.8 + 0.2);
      this.color = Math.random() > 0.5 ? "255, 215, 0" : "0, 229, 255"; // Gold or Cyan
    }
    
    update() {
      this.x += this.vx * globalSpeedMultiplier;
      this.y += this.vy * globalSpeedMultiplier;
      this.opacity -= this.fadeSpeed;
      
      if (this.opacity <= 0 || this.y < 0 || this.x < 0 || this.x > width) {
        this.reset();
        this.y = height; // Spawn at bottom
      }
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  class RosePetal {
    constructor() {
      this.reset();
    }
    
    reset() {
      this.x = Math.random() * width;
      this.y = -20;
      this.size = Math.random() * 8 + 4;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.speedY = Math.random() * 1 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 2;
    }
    
    update() {
      this.y += this.speedY * globalSpeedMultiplier;
      this.x += (this.speedX + Math.sin(this.y / 30) * 0.3) * globalSpeedMultiplier;
      this.rotation += this.rotationSpeed;
      
      if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
        this.reset();
      }
    }
    
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation * Math.PI / 180);
      ctx.beginPath();
      // Draw a soft leaf/petal shape
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-this.size, -this.size/2, -this.size, this.size, 0, this.size * 1.5);
      ctx.bezierCurveTo(this.size, this.size, this.size, -this.size/2, 0, 0);
      ctx.fillStyle = `rgba(255, 94, 126, ${this.opacity})`; // Neon Pink/Rose
      ctx.fill();
      ctx.restore();
    }
  }

  // Create initial particles
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Sparkle());
    if (i < 25) {
      particles.push(new RosePetal());
    }
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    requestAnimationFrame(loop);
  }
  loop();
}

/* ==========================================
   1. GATEWAY SCREEN & TERMINAL LOGS
   ========================================== */
function initGateway() {
  const gateway = document.getElementById("gateway-screen");
  const enterBtn = document.getElementById("enter-btn");
  const logEl = document.getElementById("gateway-log");
  const mainWrapper = document.getElementById("main-wrapper");
  const musicBox = document.getElementById("music-box");
  
  if (!gateway || !enterBtn || !logEl || !mainWrapper || !musicBox) return;

  // Terminal simulated logs
  const logs = [
    "Establishing secure orbital link...",
    "Synchronizing anniversary timestamps...",
    "Loading memory timeline cache...",
    "Populating reasons databases...",
    "Calibrating neural affection sensors...",
    "System Ready. Private Universe Unlocked."
  ];

  let logIndex = 0;
  function printLog() {
    if (logIndex < logs.length) {
      logEl.textContent = logs[logIndex];
      logIndex++;
      setTimeout(printLog, logIndex === logs.length ? 1500 : 700);
    }
  }
  printLog();

  // Enter Button trigger transition
  enterBtn.addEventListener("click", () => {
    // 1. Accelerate background particles (warp speed!)
    globalSpeedMultiplier = 18.0;
    
    // 2. Play Audio
    const audio = document.getElementById("bg-audio");
    if (audio) {
      // audio.play().then(() => {
      //   musicBox.classList.add("playing");
      //   const toggleBtn = document.getElementById("music-toggle");
      //   if (toggleBtn) toggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      //   document.querySelector(".track-status").textContent = "Playing";
      // }).catch(err => {
      //   console.log("Audio play blocked by browser. User gesture satisfied, checking...", err);
      // });
    }

    // 3. Animate Gateway Out
    gsap.to(gateway, {
      opacity: 0,
      duration: 1.5,
      ease: "power2.inOut",
      onComplete: () => {
        gateway.style.display = "none";
        
        // Return background speed to normal gradually
        gsap.to({ val: 18.0 }, {
          val: 1.0,
          duration: 2.0,
          ease: "power2.out",
          onUpdate: function() {
            globalSpeedMultiplier = this.targets()[0].val;
          }
        });
      }
    });

    // 4. Animate Main Site In
    mainWrapper.classList.remove("hidden");
    setTimeout(() => {
      mainWrapper.classList.add("revealed");
      musicBox.classList.remove("hidden");
      
      // Hero entrance animations
      gsap.from(".hero-pretitle", { opacity: 0, y: -20, duration: 1, delay: 0.5 });
      gsap.from(".hero-title", { opacity: 0, scale: 0.95, duration: 1.2, delay: 0.7, ease: "back.out(1.5)" });
      gsap.from(".hero-subtitle", { opacity: 0, y: 20, duration: 1, delay: 1.0 });
      gsap.from(".glow-btn", { opacity: 0, y: 30, duration: 1, delay: 1.3 });
    }, 100);
  });
}

/* ==========================================
   FLOATING MUSIC PLAYER
   ========================================== */
function initMusicBox() {
  const musicBox = document.getElementById("music-box");
  const audio = document.getElementById("bg-audio");
  const toggleBtn = document.getElementById("music-toggle");
  const trackStatus = document.querySelector(".track-status");
  
  if (!musicBox || !audio || !toggleBtn || !trackStatus) return;

  toggleBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      musicBox.classList.add("playing");
      toggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      trackStatus.textContent = "Playing";
    } else {
      audio.pause();
      musicBox.classList.remove("playing");
      toggleBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      trackStatus.textContent = "Paused";
    }
  });

  // Track button hover cursors
  toggleBtn.addEventListener("mouseenter", () => {
    document.getElementById("cursor-dot").classList.add("hovering");
    document.getElementById("cursor-follower").classList.add("hovering");
  });
  toggleBtn.addEventListener("mouseleave", () => {
    document.getElementById("cursor-dot").classList.remove("hovering");
    document.getElementById("cursor-follower").classList.remove("hovering");
  });
}

/* ==========================================
   DAYS COUNTER
   ========================================== */
function initDaysCounter() {
  const timerEl = document.getElementById("hud-timer");
  if (!timerEl) return;

  const anniv = new Date(CONFIG.anniversaryDate);
  const today = new Date();
  
  // Calculate difference in days
  const timeDiff = today.getTime() - anniv.getTime();
  const daysDiff = Math.max(0, Math.floor(timeDiff / (1000 * 3600 * 24)));
  
  // Format with leading zeros
  const formattedDays = String(daysDiff).padStart(3, '0');
  
  // Animate counter up starting from 000
  let currentVal = 0;
  const interval = setInterval(() => {
    if (currentVal >= daysDiff) {
      clearInterval(interval);
      timerEl.textContent = `Days Together: ${formattedDays}`;
    } else {
      currentVal += Math.ceil((daysDiff - currentVal) / 10);
      if (currentVal >= daysDiff) currentVal = daysDiff;
      timerEl.textContent = `Days Together: ${String(currentVal).padStart(3, '0')}`;
    }
  }, 30);
}

/* ==========================================
   TIMELINE RENDERING & SCROLL ANIMATION
   ========================================== */
function renderTimeline() {
  const container = document.getElementById("timeline-items");
  if (!container) return;

  container.innerHTML = ""; // Clear existing

  CONFIG.timelineEvents.forEach((ev, idx) => {
    const item = document.createElement("div");
    item.classList.add("timeline-item");
    
    item.innerHTML = `
      <div class="timeline-node"></div>
      <div class="timeline-card">
        <div class="card-header-row">
          <span class="card-date">${ev.date}</span>
          <i class="fa-solid ${ev.icon} card-icon"></i>
        </div>
        <h3 class="card-title">${ev.title}</h3>
        <p class="card-desc">${ev.desc}</p>
      </div>
    `;
    
    container.appendChild(item);
  });

  // Scroll triggering for timeline items using IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -150px 0px", // Trigger slightly before screen bottom
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  document.querySelectorAll(".timeline-item").forEach(item => {
    observer.observe(item);
  });

  // Track timeline vertical progress bar based on scroll
  window.addEventListener("scroll", () => {
    const timeline = document.getElementById("timeline");
    const progress = document.getElementById("timeline-progress");
    if (!timeline || !progress) return;
    
    const timelineRect = timeline.getBoundingClientRect();
    const timelineHeight = timeline.offsetHeight;
    const windowHeight = window.innerHeight;
    
    // Calculate scroll ratio within the timeline section
    let relativeScroll = (windowHeight / 2) - timelineRect.top;
    let progressRatio = Math.max(0, Math.min(1, relativeScroll / timelineHeight));
    
    progress.style.height = `${progressRatio * 100}%`;
  });

  // Hero explore button smooth scroll handler
  const scrollBtn = document.querySelector(".scroll-to-btn");
  if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
      const targetId = scrollBtn.getAttribute("data-target");
      const targetSec = document.getElementById(targetId);
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

/* ==========================================
   4. JAR OF HEARTS (REASONS DIALOG BOX)
   ========================================== */
function initReasonsJar() {
  const jar = document.getElementById("glass-jar");
  const modal = document.getElementById("reason-modal");
  const closeModal = document.getElementById("close-reason");
  const numEl = document.querySelector(".reason-number");
  const textEl = document.querySelector(".reason-text");
  
  if (!jar || !modal || !closeModal || !numEl || !textEl) return;

  let lastIndex = -1;

  jar.addEventListener("click", () => {
    // Generate a random reason index (don't repeat the last one)
    let index = Math.floor(Math.random() * CONFIG.reasons.length);
    while (index === lastIndex && CONFIG.reasons.length > 1) {
      index = Math.floor(Math.random() * CONFIG.reasons.length);
    }
    lastIndex = index;

    // Load data
    numEl.textContent = `Reason #0${index + 1}`;
    textEl.textContent = CONFIG.reasons[index];

    // Open Modal
    modal.classList.add("active");
    
    // Floating tiny hearts burst on click!
    triggerReasonHeartsBurst();
  });

  closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  // Close modal when clicking outside content card
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });
}

function triggerReasonHeartsBurst() {
  // Spawn 15 small temporary hearts floating from jar location
  const jarRect = document.getElementById("glass-jar").getBoundingClientRect();
  const spawnX = jarRect.left + jarRect.width / 2;
  const spawnY = jarRect.top + jarRect.height / 2;

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.textContent = ["❤️", "💖", "💝", "💕", "🌸"][Math.floor(Math.random() * 5)];
    heart.style.position = "fixed";
    heart.style.left = `${spawnX}px`;
    heart.style.top = `${spawnY}px`;
    heart.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
    heart.style.zIndex = "10006";
    heart.style.pointerEvents = "none";
    
    // Add random launch velocities
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 6 + 4;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity - 2; // Upwards bias

    document.body.appendChild(heart);

    gsap.to(heart, {
      x: `+=${vx * 15}`,
      y: `+=${vy * 15}`,
      opacity: 0,
      scale: 0.5,
      rotation: Math.random() * 360,
      duration: Math.random() * 0.8 + 0.6,
      ease: "power2.out",
      onComplete: () => {
        heart.remove();
      }
    });
  }
}

/* ==========================================
   5. INTERACTIVE FLOWER GARDEN BUILDER
   ========================================== */
function initFlowerGarden() {
  const canvas = document.getElementById("garden-canvas");
  const container = document.querySelector(".garden-canvas-wrapper");
  const countEl = document.getElementById("flower-count");
  const clearBtn = document.getElementById("clear-garden");
  
  if (!canvas || !container || !countEl || !clearBtn) return;
  const ctx = canvas.getContext("2d");

  let width = canvas.width = container.offsetWidth;
  let height = canvas.height = container.offsetHeight;

  window.addEventListener("resize", () => {
    width = canvas.width = container.offsetWidth;
    height = canvas.height = container.offsetHeight;
  });

  const flowers = [];

  class Flower {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.stemHeight = 0;
      this.targetStemHeight = Math.random() * 80 + 40;
      this.stemWidth = Math.random() * 3 + 1.5;
      
      this.bloomRadius = 0;
      this.targetBloomRadius = Math.random() * 12 + 6;
      
      this.color = ["#ff5e7e", "#ffd700", "#00e5ff", "#d81b60", "#ff4081"][Math.floor(Math.random() * 5)];
      this.petals = Math.floor(Math.random() * 3) + 5; // 5, 6, 7, 8
      this.growthSpeed = Math.random() * 2 + 1.5;
      this.bloomSpeed = Math.random() * 0.4 + 0.2;
      this.state = "growing-stem"; // growing-stem -> blooming -> bloomed
      
      // Control points for organic stem curvature
      this.cp1x = this.x + (Math.random() - 0.5) * 20;
      this.cp2x = this.x + (Math.random() - 0.5) * 40;
    }

    update() {
      if (this.state === "growing-stem") {
        this.stemHeight += this.growthSpeed;
        if (this.stemHeight >= this.targetStemHeight) {
          this.stemHeight = this.targetStemHeight;
          this.state = "blooming";
        }
      } else if (this.state === "blooming") {
        this.bloomRadius += this.bloomSpeed;
        if (this.bloomRadius >= this.targetBloomRadius) {
          this.bloomRadius = this.targetBloomRadius;
          this.state = "bloomed";
        }
      }
    }

    draw() {
      // Draw Stem (curved Bezier line)
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      const topY = this.y - this.stemHeight;
      // Curved stem control point variables
      ctx.bezierCurveTo(this.cp1x, this.y - this.stemHeight/3, this.cp2x, this.y - this.stemHeight * 2/3, this.x, topY);
      ctx.lineWidth = this.stemWidth;
      ctx.strokeStyle = "rgba(46, 213, 115, 0.6)"; // Glowing green
      ctx.stroke();

      // Draw Bloom if blooming or bloomed
      if (this.state !== "growing-stem") {
        ctx.save();
        ctx.translate(this.x, topY);
        
        // Draw leaves/petals circles
        for (let i = 0; i < this.petals; i++) {
          const angle = (i * 2 * Math.PI) / this.petals;
          const petalX = Math.cos(angle) * this.bloomRadius;
          const petalY = Math.sin(angle) * this.bloomRadius;
          
          ctx.beginPath();
          ctx.arc(petalX, petalY, this.bloomRadius * 0.8, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = this.color;
          ctx.fill();
        }

        // Center pollen circle
        ctx.beginPath();
        ctx.arc(0, 0, this.bloomRadius * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ffffff";
        ctx.fill();

        ctx.restore();
      }
    }
  }

  // Handle click to spawn flowers
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Plant a new flower
    const flower = new Flower(x, y);
    flowers.push(flower);
    
    // Update count display
    countEl.textContent = flowers.length;

    // Custom tiny floating sparkles on click
    for(let i=0; i<8; i++) {
      triggerGardenSparkle(e.clientX, e.clientY, flower.color);
    }
  });

  clearBtn.addEventListener("click", () => {
    flowers.length = 0;
    countEl.textContent = 0;
    ctx.clearRect(0, 0, width, height);
  });

  // Independent animation frame loop for garden canvas
  function animateGarden() {
    ctx.clearRect(0, 0, width, height);
    flowers.forEach(f => {
      f.update();
      f.draw();
    });
    requestAnimationFrame(animateGarden);
  }
  animateGarden();
}

function triggerGardenSparkle(x, y, color) {
  const spark = document.createElement("div");
  spark.style.position = "fixed";
  spark.style.left = `${x}px`;
  spark.style.top = `${y}px`;
  spark.style.width = "4px";
  spark.style.height = "4px";
  spark.style.borderRadius = "50%";
  spark.style.backgroundColor = color;
  spark.style.pointerEvents = "none";
  spark.style.zIndex = "1000";
  spark.style.boxShadow = `0 0 8px ${color}`;

  document.body.appendChild(spark);

  const angle = Math.random() * Math.PI * 2;
  const speed = Math.random() * 4 + 2;

  gsap.to(spark, {
    x: `+=${Math.cos(angle) * speed * 10}`,
    y: `+=${Math.sin(angle) * speed * 10 - 20}`,
    opacity: 0,
    scale: 0.2,
    duration: 1.0,
    onComplete: () => spark.remove()
  });
}

/* ==========================================
   6. LOVE LETTER & RUNAWAY BUTTON LOGIC
   ========================================== */
function initLoveLetter() {
  const seal = document.getElementById("wax-seal");
  const envelope = document.getElementById("envelope");
  const letterText = document.getElementById("typed-letter-text");
  
  const yesBtn = document.getElementById("date-yes");
  const noBtn = document.getElementById("date-no");
  const successScreen = document.getElementById("success-screen");
  const closeSuccess = document.getElementById("close-success");
  
  if (!seal || !envelope || !letterText || !yesBtn || !noBtn || !successScreen || !closeSuccess) return;

  let typewriterTriggered = false;

  // Click seal to open envelope
  seal.addEventListener("click", () => {
    envelope.classList.add("open");
    
    // Typewriter effect on letter paper
    if (!typewriterTriggered) {
      typewriterTriggered = true;
      setTimeout(startLetterTypewriter, 800); // Wait for open transition
    }
  });

  function startLetterTypewriter() {
    let charIndex = 0;
    const txt = CONFIG.loveLetter;
    
    letterText.textContent = "";

    function type() {
      if (charIndex < txt.length) {
        letterText.textContent += txt.charAt(charIndex);
        charIndex++;
        
        // Dynamic speed mapping based on punctuation for natural typing rhythm
        const nextChar = txt.charAt(charIndex);
        let speed = 25;
        if (nextChar === '.' || nextChar === '!') speed = 300;
        else if (nextChar === ',') speed = 150;
        
        setTimeout(type, speed);
      }
    }
    type();
  }

  // Playful Runaway Button Logic
  let isRunawayActive = false;

  function runaway() {
    const paper = document.querySelector(".letter-paper");
    if (!paper) return;

    if (!isRunawayActive) {
      isRunawayActive = true;
      // Set container position relative if not set
      paper.style.position = "relative";
      // Change button style to absolute and re-parent it to the paper wrapper
      noBtn.style.position = "absolute";
      noBtn.style.zIndex = "100";
      paper.appendChild(noBtn);
    }

    const paperRect = paper.getBoundingClientRect();
    
    // Generate random coordinates inside paper boundary safely (with padding)
    const padding = 20;
    const newX = Math.random() * (paperRect.width - noBtn.offsetWidth - (padding * 2)) + padding;
    const newY = Math.random() * (paperRect.height - noBtn.offsetHeight - (padding * 2)) + padding;

    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
  }

  noBtn.addEventListener("mouseenter", runaway);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault(); // Stop touch defaults
    runaway();
  });

  // Clicking YES triggers confetti celebration
  yesBtn.addEventListener("click", () => {
    successScreen.classList.remove("hidden");
    
    // Canvas Confetti blasts!
    const duration = 5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      // Side confetti launchers
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ["#ff5e7e", "#ffd700", "#d81b60"]
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ["#ff5e7e", "#ffd700", "#d81b60"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    // Also shoot center massive pop!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#ff5e7e", "#ffd700", "#ffffff"]
    });
  });

  closeSuccess.addEventListener("click", () => {
    successScreen.classList.add("hidden");
  });
}
