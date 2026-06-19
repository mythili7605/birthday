// ==========================================
// CONFIGURATION & SEED DATA
// ==========================================

// The secret password to unlock the gift
const SECRET_PASSWORD = "love you himami";

// Photos database
const PHOTOS = [
    {
        url: "WhatsApp Image 2026-06-15 at 16.34.14.jpeg",
        caption: "Our very first picture together 💕",
        category: "sisters"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 16.34.10.jpeg",
        caption: "That sweet, glowing smile! 😊",
        category: "sweet"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 16.34.10 (1).jpeg",
        caption: "Always posing like a diva! 💅✨",
        category: "sisters"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 16.34.10 (2).jpeg",
        caption: "Double the trouble, double the fun! 👯‍♀️",
        category: "sisters"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 16.34.11.jpeg",
        caption: "Making memories wherever we go 🌸",
        category: "sweet"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 16.34.13.jpeg",
        caption: "The silly faces we make together! 🤪",
        category: "silly"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 16.34.13 (1).jpeg",
        caption: "My absolute favorite person! 🌎❤️",
        category: "sweet"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 16.34.13 (2).jpeg",
        caption: "Stunning as always, dear sister! 🌟",
        category: "sweet"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 19.42.26.jpeg",
        caption: "Capturing the beauty of the moment 📸",
        category: "sweet"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 19.42.27.jpeg",
        caption: "Glow up mode is always turned ON! 💫",
        category: "silly"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 19.42.27 (1).jpeg",
        caption: "Sisters by blood, best friends by choice! 💕",
        category: "sisters"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 19.42.28.jpeg",
        caption: "Radiating absolute pure happiness ☀️💖",
        category: "sweet"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 19.42.30.jpeg",
        caption: "Chasing dreams and catching smiles 🌸",
        category: "sweet"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 19.42.31.jpeg",
        caption: "Partners in crime, forever and ever 🤝🏼",
        category: "sisters"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 19.42.31 (1).jpeg",
        caption: "Keep shining bright like a star! ⭐",
        category: "sweet"
    },
    {
        url: "WhatsApp Image 2026-06-15 at 19.49.50.jpeg",
        caption: "Treasuring every single snapshot 👭",
        category: "sisters"
    },
    {
        url: "image.png",
        caption: "Happy Birthday, my sunshine! ☀️🎁",
        category: "sweet"
    }
];

// Timeline memories
const TIMELINE = [
    {
        emoji: "👶",
        year: "The Beginning",
        title: "Our First Meeting",
        desc: "The day you came into my life, everything changed. I looked at you and knew I had a best friend for life."
    },
    {
        emoji: "🧸",
        year: "Childhood Days",
        title: "Partners in Mischief",
        desc: "Playing pretend, fighting over toys, sharing secrets under blanket forts — our childhood was magical."
    },
    {
        emoji: "📸",
        year: "Growing Up",
        title: "Making Memories",
        desc: "Every photo tells a story. Every laugh echoes a memory. Growing up with you has been the greatest gift."
    },
    {
        emoji: "🌸",
        year: "Today & Beyond",
        title: "My Forever Best Friend",
        desc: "No matter how far life takes us, you will always be my first friend, my truest partner, and my heart's home."
    }
];

// Reasons You Are Special
const REASONS = [
    {
        icon: "fa-heart-circle-check",
        title: "My Built-in Best Friend",
        desc: "From childhood secrets to life's milestones, you have always been my safest haven and my true home."
    },
    {
        icon: "fa-face-laugh-beam",
        title: "You Spark Joy & Laughter",
        desc: "No matter how tough my day is, a single silly text or voice note from you can instantly light up my world."
    },
    {
        icon: "fa-shield-heart",
        title: "Your Fierce Support",
        desc: "You are my loudest cheerleader in victory and my strongest shoulder when I feel low. You always have my back."
    },
    {
        icon: "fa-wand-magic-sparkles",
        title: "Your Kind & Generous Soul",
        desc: "You carry so much empathy and warmth for everyone. You make the world a much gentler, happier place."
    },
    {
        icon: "fa-hourglass-half",
        title: "Countless Beautiful Memories",
        desc: "Late-night talks, childhood games, silly fights over clothes — these are my life's greatest treasures."
    },
    {
        icon: "fa-star",
        title: "You Are Incredibly Strong",
        desc: "Your resilience and determination inspire everyone around you. You handle challenges with such grace."
    }
];

// Birthday Wishes
const WISHES = [
    { text: "May your every dream take flight and touch the sky.", emoji: "🦋" },
    { text: "May your days be filled with endless sunshine and laughter.", emoji: "☀️" },
    { text: "May love surround you in everything you do.", emoji: "💖" },
    { text: "May you find beauty in every little moment of life.", emoji: "🌸" },
    { text: "May success chase you wherever you go.", emoji: "🏆" },
    { text: "May good health and happiness be your lifelong companions.", emoji: "🌿" },
    { text: "May you always know how deeply and fiercely you are loved.", emoji: "❤️‍🔥" },
    { text: "May this year bring you closer to everything your heart desires.", emoji: "✨" }
];

// Floating heart emojis for the background
const HEART_EMOJIS = ["💖", "💗", "💕", "💓", "🩷", "❤️", "🤍", "✨", "🌸"];

// ==========================================
// STATE MANAGEMENT
// ==========================================
let isPlaying = false;
const bgMusic = document.getElementById("bg-music");
const musicToggleBtn = document.getElementById("music-toggle-btn");
const musicTooltip = document.querySelector(".music-tooltip");

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Create floating hearts in background
    initFloatingHearts();

    // 2. Create lock screen particles
    initLockParticles();

    // 3. Setup password / lock screen
    setupLockScreen();

    // 4. Setup sparkle click effects
    initSparkleCanvas();

    // 5. Music controller
    musicToggleBtn.addEventListener("click", toggleMusic);
});

// ==========================================
// FLOATING HEARTS BACKGROUND
// ==========================================
function initFloatingHearts() {
    const container = document.getElementById("bg-decorations");
    const count = 20;

    for (let i = 0; i < count; i++) {
        const span = document.createElement("span");
        span.className = "floating-heart";
        span.innerText = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];

        span.style.left = `${Math.random() * 100}%`;
        span.style.fontSize = `${Math.random() * 1.5 + 0.8}rem`;
        span.style.animationDelay = `${Math.random() * 15}s`;
        span.style.animationDuration = `${Math.random() * 15 + 10}s`;

        container.appendChild(span);
    }
}

// ==========================================
// LOCK SCREEN PARTICLES
// ==========================================
function initLockParticles() {
    const container = document.getElementById("lock-particles");
    const count = 40;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement("div");
        particle.className = "lock-particle";

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.width = `${Math.random() * 4 + 2}px`;
        particle.style.height = particle.style.width;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.animationDuration = `${Math.random() * 10 + 8}s`;

        // Vary colors
        const colors = [
            "rgba(255, 77, 121, 0.5)",
            "rgba(255, 128, 160, 0.4)",
            "rgba(255, 209, 102, 0.5)",
            "rgba(255, 255, 255, 0.3)"
        ];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(particle);
    }
}

// ==========================================
// PASSWORD LOCK SCREEN LOGIC
// ==========================================
function setupLockScreen() {
    const passwordInput = document.getElementById("password-input");
    const unlockBtn = document.getElementById("unlock-btn");
    const hint = document.getElementById("password-hint");

    function attemptUnlock() {
        const value = passwordInput.value.trim().toLowerCase();

        if (value === SECRET_PASSWORD) {
            // SUCCESS — unlock
            hint.textContent = "✨ Unlocking your gift...";
            hint.style.color = "#4ade80";

            // Trigger confetti burst
            triggerFullConfetti();

            setTimeout(() => {
                const lockScreen = document.getElementById("lock-screen");
                lockScreen.classList.add("unlocked");

                // Show reveal overlay
                setTimeout(() => {
                    lockScreen.style.display = "none";
                    showRevealOverlay();
                }, 800);
            }, 600);
        } else if (value === "") {
            hint.textContent = "💭 Please type the secret word...";
            hint.style.color = "#ff6b8a";
        } else {
            hint.textContent = "❌ That's not quite right. Hint: What does Smily say to Himami? 💕";
            hint.style.color = "#ff6b8a";
            passwordInput.classList.add("shake");
            setTimeout(() => passwordInput.classList.remove("shake"), 500);
        }
    }

    unlockBtn.addEventListener("click", attemptUnlock);
    passwordInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") attemptUnlock();
    });
}

// ==========================================
// MAGICAL REVEAL OVERLAY
// ==========================================
function showRevealOverlay() {
    const overlay = document.getElementById("reveal-overlay");
    overlay.classList.add("active");

    // Play music automatically
    playMusic();

    // Multiple confetti bursts
    triggerHeartsConfetti();
    setTimeout(() => triggerFullConfetti(), 800);
    setTimeout(() => triggerHeartsConfetti(), 1600);

    // Typewriter effect for the caption
    const captionEl = document.getElementById("reveal-caption");
    const captionText = "This was our first picture together... the beginning of countless beautiful memories ❤️";

    setTimeout(() => {
        typeWriter(captionEl, captionText, 40);
    }, 2200);

    // Setup explore button
    document.getElementById("explore-btn").addEventListener("click", () => {
        overlay.style.transition = "all 1s ease";
        overlay.style.opacity = "0";
        overlay.style.transform = "scale(1.1)";

        setTimeout(() => {
            overlay.style.display = "none";
            showMainContent();
        }, 800);
    });
}

// ==========================================
// SHOW MAIN CONTENT (After Reveal)
// ==========================================
function showMainContent() {
    const mainContent = document.getElementById("main-content");
    mainContent.classList.add("visible");

    // Confetti celebration
    triggerBirthdayExplosion();

    // Render all dynamic components
    renderTimeline();
    renderReasons();
    renderWishes();
    renderGallery("all");
    setupGalleryFilters();
    initBirthdayCounter();
    initCakeLogic();
    setupLetterLogic();
    setupLightbox();

    // Setup scroll reveal animations
    setupScrollReveal();
}

// ==========================================
// TYPEWRITER EFFECT
// ==========================================
function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.style.opacity = "1";
    element.textContent = "";

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================
function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                // Also reveal child animated items with stagger
                const children = entry.target.querySelectorAll(
                    ".timeline-item, .reason-card, .wish-item"
                );
                children.forEach((child, i) => {
                    setTimeout(() => {
                        child.classList.add("visible");
                    }, i * 150);
                });
            }
        });
    }, observerOptions);

    document.querySelectorAll(".section").forEach(section => {
        observer.observe(section);
    });
}

// ==========================================
// SECTION 1: TIMELINE RENDERING
// ==========================================
function renderTimeline() {
    const container = document.getElementById("timeline");

    TIMELINE.forEach((item, index) => {
        const el = document.createElement("div");
        el.className = "timeline-item";
        el.innerHTML = `
            <span class="timeline-emoji">${item.emoji}</span>
            <div class="timeline-year">${item.year}</div>
            <div class="timeline-title">${item.title}</div>
            <div class="timeline-desc">${item.desc}</div>
        `;
        container.appendChild(el);
    });
}

// ==========================================
// SECTION 2: REASONS CARDS RENDERING
// ==========================================
function renderReasons() {
    const grid = document.getElementById("reasons-grid");

    REASONS.forEach((reason, index) => {
        const card = document.createElement("div");
        card.className = "reason-card";
        card.innerHTML = `
            <div class="reason-icon">
                <i class="fas ${reason.icon}"></i>
            </div>
            <h3>${reason.title}</h3>
            <p>${reason.desc}</p>
        `;
        grid.appendChild(card);
    });
}

// ==========================================
// SECTION 4: BIRTHDAY WISHES RENDERING
// ==========================================
function renderWishes() {
    const container = document.getElementById("wishes-container");

    WISHES.forEach((wish, index) => {
        const el = document.createElement("div");
        el.className = "wish-item";
        el.innerHTML = `
            <div class="wish-number">${index + 1}</div>
            <div class="wish-text">${wish.text} <span class="wish-emoji">${wish.emoji}</span></div>
        `;
        container.appendChild(el);
    });
}

// ==========================================
// SECTION 5: MEMORY GALLERY
// ==========================================
function renderGallery(filter = "all") {
    const grid = document.getElementById("polaroid-grid");
    grid.innerHTML = "";

    const filteredPhotos = filter === "all"
        ? PHOTOS
        : PHOTOS.filter(photo => photo.category === filter);

    filteredPhotos.forEach((photo, index) => {
        const card = document.createElement("div");
        card.className = "polaroid-card";

        const randomRot = (Math.random() * 6 - 3).toFixed(1);
        card.style.setProperty("--rotation", `${randomRot}deg`);

        card.innerHTML = `
            <div class="polaroid-img-wrapper">
                <img class="polaroid-img" src="${photo.url}" alt="Memory with Smily" loading="lazy">
            </div>
            <div class="polaroid-caption">${photo.caption}</div>
        `;

        card.addEventListener("click", () => {
            openLightbox(photo.url, photo.caption);
        });

        grid.appendChild(card);
    });
}

function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            filterButtons.forEach(b => b.classList.remove("active"));
            e.currentTarget.classList.add("active");
            const filterValue = e.currentTarget.getAttribute("data-filter");
            renderGallery(filterValue);
        });
    });
}

// ==========================================
// LIGHTBOX
// ==========================================
function openLightbox(url, caption) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    lightboxImg.src = url;
    lightboxCaption.innerText = caption;
    lightbox.classList.add("active");
}

function closeLightbox() {
    document.getElementById("lightbox").classList.remove("active");
}

function setupLightbox() {
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
        if (e.target === document.getElementById("lightbox")) {
            closeLightbox();
        }
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
    });
}

// ==========================================
// MUSIC CONTROLLER
// ==========================================
function playMusic() {
    bgMusic.play().then(() => {
        isPlaying = true;
        musicToggleBtn.classList.add("playing");
        musicToggleBtn.querySelector("i").className = "fas fa-pause";
        if (musicTooltip) musicTooltip.style.display = "none";
    }).catch(err => {
        console.log("Autoplay blocked:", err);
    });
}

function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        isPlaying = false;
        musicToggleBtn.classList.remove("playing");
        musicToggleBtn.querySelector("i").className = "fas fa-music";
    } else {
        playMusic();
    }
}

// ==========================================
// BIRTHDAY COUNTER
// ==========================================
function initBirthdayCounter() {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    const counterTitle = document.getElementById("counter-title");

    const bdayMonth = 5; // June (0-indexed)
    const bdayDate = 20; // June 20

    function updateCounter() {
        const now = new Date();
        const targetYear = now.getFullYear();

        let targetBday = new Date(targetYear, bdayMonth, bdayDate, 0, 0, 0);

        if (now.getMonth() === bdayMonth && now.getDate() > bdayDate) {
            targetBday.setFullYear(targetYear + 1);
        } else if (now.getMonth() > bdayMonth) {
            targetBday.setFullYear(targetYear + 1);
        }

        const isTodayBday = (now.getMonth() === bdayMonth && now.getDate() === bdayDate);

        if (isTodayBday) {
            counterTitle.innerHTML = "🎉 THE CELEBRATION IS LIVE! HAPPY BIRTHDAY SMILY! 🥳💖";
            const endOfDay = new Date(targetYear, bdayMonth, bdayDate, 23, 59, 59);
            const diff = endOfDay - now;
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            daysEl.innerText = "00";
            hoursEl.innerText = String(hours).padStart(2, "0");
            minutesEl.innerText = String(minutes).padStart(2, "0");
            secondsEl.innerText = String(seconds).padStart(2, "0");
        } else {
            counterTitle.innerText = "Countdown to your next birthday celebration! ⏱️🌸";
            const diff = targetBday - now;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            daysEl.innerText = String(days).padStart(2, "0");
            hoursEl.innerText = String(hours).padStart(2, "0");
            minutesEl.innerText = String(minutes).padStart(2, "0");
            secondsEl.innerText = String(seconds).padStart(2, "0");
        }
    }

    updateCounter();
    setInterval(updateCounter, 1000);
}

// ==========================================
// INTERACTIVE CAKE
// ==========================================
function initCakeLogic() {
    const candles = document.querySelectorAll(".candle");
    const statusText = document.getElementById("wish-status");
    const relightBtn = document.getElementById("relight-btn");
    let activeCandlesCount = candles.length;

    candles.forEach(candle => {
        candle.addEventListener("click", () => {
            if (!candle.classList.contains("extinguished")) {
                candle.classList.add("extinguished");
                activeCandlesCount--;
                triggerSparkConfetti();

                if (activeCandlesCount === 0) {
                    statusText.innerHTML = "✨ Your wish is sent to the stars! May it all come true! 💫💖";
                    relightBtn.style.display = "block";
                    setTimeout(() => triggerBirthdayExplosion(), 300);
                } else {
                    statusText.innerText = `${activeCandlesCount} candle${activeCandlesCount > 1 ? 's' : ''} left to blow out!`;
                }
            }
        });
    });

    relightBtn.addEventListener("click", () => {
        candles.forEach(candle => candle.classList.remove("extinguished"));
        activeCandlesCount = candles.length;
        statusText.innerText = "Blow out all 5 candles! 🕯️";
        relightBtn.style.display = "none";
        triggerSparkConfetti();
    });
}

// ==========================================
// LETTER ENVELOPE
// ==========================================
function setupLetterLogic() {
    const envelope = document.getElementById("envelope");
    envelope.addEventListener("click", (e) => {
        if (e.target.closest("#letter-scroll") && envelope.classList.contains("open")) {
            return;
        }
        envelope.classList.toggle("open");

        if (envelope.classList.contains("open")) {
            setTimeout(() => triggerHeartsConfetti(), 600);
        }
    });
}

// ==========================================
// SPARKLE CLICK EFFECTS
// ==========================================
function initSparkleCanvas() {
    const canvas = document.getElementById("sparkle-canvas");
    const ctx = canvas.getContext("2d");
    let sparkles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Sparkle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 4 + 2;
            this.speedX = (Math.random() - 0.5) * 6;
            this.speedY = (Math.random() - 0.5) * 6;
            this.opacity = 1;
            this.decay = Math.random() * 0.02 + 0.015;
            this.color = [
                "#ff4d79", "#ffccd5", "#ffd166", "#ff80a0", "#ffffff", "#ff9e7a"
            ][Math.floor(Math.random() * 6)];
            this.rotation = Math.random() * Math.PI * 2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.speedY += 0.08; // gravity
            this.opacity -= this.decay;
            this.rotation += 0.1;
            this.size *= 0.98;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = this.opacity;

            // Draw a small star/sparkle shape
            ctx.fillStyle = this.color;
            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
                ctx.lineTo(0, -this.size);
                ctx.rotate(Math.PI / 4);
                ctx.lineTo(0, -this.size * 0.4);
                ctx.rotate(Math.PI / 4);
            }
            ctx.closePath();
            ctx.fill();

            ctx.restore();
        }

        isDead() {
            return this.opacity <= 0;
        }
    }

    document.addEventListener("click", (e) => {
        // Don't sparkle on input fields or buttons that have their own functionality
        if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

        const count = 12;
        for (let i = 0; i < count; i++) {
            sparkles.push(new Sparkle(e.clientX, e.clientY));
        }
    });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        sparkles = sparkles.filter(s => !s.isDead());
        sparkles.forEach(s => {
            s.update();
            s.draw();
        });

        requestAnimationFrame(animate);
    }
    animate();
}

// ==========================================
// CONFETTI EFFECT GENERATORS
// ==========================================
function triggerFullConfetti() {
    if (typeof confetti === "undefined") return;
    confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ff4d79', '#ffccd5', '#ffd166', '#ffffff', '#ff80a0']
    });
}

function triggerSparkConfetti() {
    if (typeof confetti === "undefined") return;
    confetti({
        particleCount: 25,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ffccd5', '#ffd166', '#ff80a0']
    });
    confetti({
        particleCount: 25,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ffccd5', '#ffd166', '#ff80a0']
    });
}

function triggerHeartsConfetti() {
    if (typeof confetti === "undefined") return;
    confetti({
        spread: 360,
        ticks: 60,
        gravity: 0,
        decay: 0.94,
        startVelocity: 30,
        particleCount: 40,
        scalar: 1.2,
        shapes: ['heart'],
        colors: ['#ff4d79', '#ffccd5', '#ff3366', '#ff80a0']
    });
}

function triggerBirthdayExplosion() {
    if (typeof confetti === "undefined") return;
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff4d79', '#ffd166', '#ff80a0']
        });
        confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff4d79', '#ffd166', '#ff80a0']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
