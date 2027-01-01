// ============================================================
// NEW YEAR 2027 WEBSITE - COMPLETE JAVASCRIPT
// Existing website features preserved + countdown music upgrade
// ============================================================

const revealBtn = document.getElementById("revealBtn");
const surprise = document.getElementById("surprise");
const wishBtn = document.getElementById("wishBtn");
const wishText = document.getElementById("wishText");
const shareBtn = document.getElementById("shareBtn");

// REVEAL SURPRISE
revealBtn.addEventListener("click", () => {

    surprise.classList.remove("hidden");

    surprise.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    revealBtn.textContent = "EXPERIENCE UNLOCKED ✨";
    revealBtn.disabled = true;

    // Launch fireworks when surprise opens
    launchFireworks();

});

// RANDOM WISHES
const wishes = [
    "May your biggest dreams become reality. ✨",
    "May you find happiness in every little moment. ❤️",
    "May 2027 surprise you in beautiful ways. 🌟",
    "May your hard work turn into unforgettable success. 🏆",
    "More laughter, less stress and unlimited adventures! 🚀",
    "May this chapter become your favourite one yet. 💛"
];

wishBtn.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * wishes.length);

    wishText.textContent = wishes[randomIndex];

});

// SHARE
shareBtn.addEventListener("click", async () => {

    try {

        if (navigator.share) {

            await navigator.share({
                title: "Happy New Year 2027!",
                text: "A little New Year magic for you ✨",
                url: window.location.href
            });

        } else {

            await navigator.clipboard.writeText(window.location.href);
            shareBtn.textContent = "LINK COPIED! ✓";

        }

    } catch (error) {
        console.log("Sharing cancelled or unavailable.");
    }

});

// FLOATING PARTICLES
function createParticles() {

    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "vw";

        particle.style.animationDuration =
            (Math.random() * 10 + 8) + "s";

        particle.style.animationDelay =
            (Math.random() * 10) + "s";

        document.body.appendChild(particle);

    }

}

createParticles();

// MOUSE GLOW
const glow = document.querySelector(".glow");

document.addEventListener("mousemove", (event) => {

    if (!glow) return;

    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";

});

// FIREWORKS ENGINE
const canvas = document.getElementById("fireworks");
const ctx = canvas ? canvas.getContext("2d") : null;

let fireworks = [];
let particles = [];

function resizeCanvas() {

    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// CREATE FIREWORK
function createFirework(x, y) {

    if (!ctx) return;

    const colors = ["#FFD700", "#F5C76E", "#FFFFFF", "#E8A838"];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 5 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,
            decay: Math.random() * 0.015 + 0.008,

            color: color,
            size: Math.random() * 2 + 1

        });

    }

}

// FIREWORK ANIMATION
function animateFireworks() {

    if (!ctx) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.025;

        particle.alpha -= particle.decay;

        ctx.globalAlpha = Math.max(0, particle.alpha);

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}

if (ctx) {
    animateFireworks();
}

// LAUNCH FIREWORKS
function launchFireworks() {

    let count = 0;

    const interval = setInterval(() => {

        createFirework(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight * 0.6
        );

        count++;

        if (count >= 12) {
            clearInterval(interval);
        }

    }, 350);

}


/* MYSTERY GIFT INTERACTION */

const giftBox = document.getElementById("giftBox");
const openGiftBtn = document.getElementById("openGiftBtn");
const giftMessage = document.getElementById("giftMessage");
const giftText = document.getElementById("giftText");

const giftWishes = [

    "You are capable of achieving incredible things. Never stop believing in yourself. ❤️",

    "May your life be full of laughter, beautiful surprises and unforgettable adventures. ✨",

    "Remember, your presence makes someone's world a little brighter. Keep shining! 🌟",

    "May every challenge turn into a lesson and every dream turn into a reality. 🚀",

    "You deserve happiness, success, peace and all the good things life has to offer. 💛"

];

function openGift() {

    if (!giftBox || !openGiftBtn || !giftMessage || !giftText) return;

    if (giftBox.classList.contains("open")) {
        return;
    }

    giftBox.classList.add("open");

    openGiftBtn.textContent = "SURPRISE UNLOCKED ✨";

    const randomWish = Math.floor(
        Math.random() * giftWishes.length
    );

    giftText.textContent = giftWishes[randomWish];

    setTimeout(() => {

        giftMessage.classList.remove("hidden");

        giftMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 700);

}

if (giftBox) {
    giftBox.addEventListener("click", openGift);
}

if (openGiftBtn) {
    openGiftBtn.addEventListener("click", openGift);
}


/* FUNNY INTERACTION */

const funBtn = document.getElementById("funBtn");
const funText = document.getElementById("funText");

const funnyMessages = [

    "Congratulations! You have officially survived another year of my nonsense. 😂",

    "New year, same you. Please don't become too expensive to handle. 😭",

    "Your 2027 prediction: 99% chances of success, 100% chances of overthinking. 🤣",

    "Breaking news: You are officially one of the coolest people on this planet. 📰",

    "Your biggest achievement this year? Still tolerating people. Respect. 🫡",

    "Warning: Too much awesomeness detected. Please remain humble. 😎"

];

if (funBtn) {
    funBtn.addEventListener("click", () => {

        const randomNumber = Math.floor(
            Math.random() * funnyMessages.length
        );

        funText.textContent = funnyMessages[randomNumber];

    });
}


/* BACKGROUND MUSIC CONTROL
   Music is prepared silently after the visitor's first interaction.
   It becomes audible when the countdown finishes.
*/

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPrimed = false;
let musicPlaying = false;
let musicPreparationStarted = false;

function updateMusicButton(isPlaying) {

    if (!musicToggle) return;

    musicToggle.textContent = isPlaying
        ? "♫ MUSIC ON"
        : "♫ PLAY MUSIC";

    musicToggle.setAttribute(
        "aria-label",
        isPlaying ? "Pause background music" : "Play background music"
    );

}

// Prepare the audio after the visitor interacts with the page.
// This is needed because browsers usually block audio autoplay.
async function prepareMusic() {

    if (!backgroundMusic || musicPreparationStarted) return;

    musicPreparationStarted = true;

    try {

        backgroundMusic.volume = 0.65;
        backgroundMusic.muted = true;

        await backgroundMusic.play();

        musicPrimed = true;

        // If countdown already ended, make the music audible now.
        if (introFinished) {
            backgroundMusic.muted = false;
            musicPlaying = true;
            updateMusicButton(true);
        }

    } catch (error) {

        musicPrimed = false;
        musicPreparationStarted = false;

        console.log(
            "Browser did not allow music preparation. Visitor can use the music button.",
            error
        );

    }

}

// Listen for the first tap, click, or keyboard interaction.
// This does not force sound on immediately; music waits for the countdown.
document.addEventListener("pointerdown", prepareMusic, { once: true });
document.addEventListener("keydown", prepareMusic, { once: true });

// Called when the countdown finishes.
async function startCelebrationMusic() {

    if (!backgroundMusic) {
        console.warn("Audio element #backgroundMusic was not found.");
        return;
    }

    try {

        // If audio was prepared on an earlier user interaction,
        // unmute it at the celebration moment.
        if (musicPrimed && !backgroundMusic.paused) {

            backgroundMusic.muted = false;
            backgroundMusic.volume = 0.65;

        } else {

            // Try directly as a fallback. Some browsers may allow it.
            backgroundMusic.muted = false;
            backgroundMusic.volume = 0.65;

            await backgroundMusic.play();

        }

        musicPlaying = true;
        updateMusicButton(true);

    } catch (error) {

        musicPlaying = false;
        updateMusicButton(false);

        console.log(
            "Automatic music was blocked by the browser. Tap the music button to play.",
            error
        );

    }

}

// Manual play/pause button remains available at all times.
if (musicToggle && backgroundMusic) {

    updateMusicButton(false);

    musicToggle.addEventListener("click", async () => {

        if (!musicPlaying) {

            try {

                backgroundMusic.muted = false;
                backgroundMusic.volume = 0.65;

                await backgroundMusic.play();

                musicPlaying = true;
                musicPrimed = true;

                updateMusicButton(true);

            } catch (error) {

                console.log("Music could not be played:", error);

                musicToggle.textContent = "CHECK MUSIC FILE ♫";

            }

        } else {

            backgroundMusic.pause();

            musicPlaying = false;

            updateMusicButton(false);

        }

    });

}


/* CINEMATIC COUNTDOWN */

const introScreen = document.getElementById("introScreen");
const countdown = document.getElementById("countdown");
const celebrationScreen = document.getElementById("celebrationScreen");
const skipIntro = document.getElementById("skipIntro");
const continueBtn = document.getElementById("continueBtn");

let introFinished = false;

function finishIntro() {

    if (introFinished) return;

    introFinished = true;

    if (introScreen) {
        introScreen.style.opacity = "0";
    }

    setTimeout(() => {

        if (introScreen) {
            introScreen.style.display = "none";
        }

        if (celebrationScreen) {
            celebrationScreen.classList.remove("celebration-hidden");
        }

        // Trigger a fireworks celebration
        launchFireworks();

        // Start the background music as the celebration appears.
        startCelebrationMusic();

    }, 1000);

}

let number = 3;

const countdownTimer = setInterval(() => {

    if (introFinished) {
        clearInterval(countdownTimer);
        return;
    }

    number--;

    if (number > 0) {

        if (countdown) {
            countdown.textContent = number;
        }

    } else {

        if (countdown) {
            countdown.textContent = "2027 ✨";
        }

        clearInterval(countdownTimer);

        setTimeout(finishIntro, 1000);

    }

}, 1000);

if (skipIntro) {
    skipIntro.addEventListener("click", () => {

        clearInterval(countdownTimer);

        finishIntro();

    });
}

if (continueBtn) {
    continueBtn.addEventListener("click", () => {

        if (!celebrationScreen) return;

        celebrationScreen.style.opacity = "0";

        setTimeout(() => {

            celebrationScreen.classList.add("celebration-hidden");

            celebrationScreen.style.opacity = "1";

        }, 1000);

    });
}


/* ANIMATED ENVELOPE */

const envelope = document.getElementById("envelope");
const letterBtn = document.getElementById("letterBtn");

function openLetter() {

    if (!envelope || !letterBtn) return;

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {

        letterBtn.textContent = "CLOSE YOUR LETTER 💌";

    } else {

        letterBtn.textContent = "OPEN YOUR LETTER 💌";

    }

}

if (envelope) {
    envelope.addEventListener("click", openLetter);
}

if (letterBtn) {
    letterBtn.addEventListener("click", openLetter);
}
