/* =========================
   SECTION NAVIGATION
========================= */
function next(id) {
    document.querySelectorAll("section").forEach(
        section => section.classList.remove("active")
    );
    document.getElementById(id).classList.add("active");

    // Start confetti when reaching cake page
    if (id === "end") {
        startConfetti();
    }
}

/* =========================
   MESSAGES (SEQUENCE)
========================= */
const messages = [
    "You make ordinary days brighter ✨",
    "Your smile is someone’s safe place 😊",
    "Best friends like you are rare 🌸",
    "Never doubt your worth — ever 💖",
    "You deserve happiness without reasons 🎈",
    "You are funny without trying 😄"
];

let msgIndex = 0;

function nextMessage() {
    if (msgIndex < messages.length) {
        document.getElementById("msg").innerText = messages[msgIndex];
        msgIndex++;
    }

    if (msgIndex === messages.length) {
        document.getElementById("msgBtn").disabled = true;
        document.getElementById("toGiftsBtn").style.display = "inline-block";
    }
}

/* =========================
   GIFTS (SEQUENCE)
========================= */
const gifts = [
    "🎁 Gift 1: God Bless you with Endless laughter",
    "🎁 Gift 2: God bless you with Peace of mind",
    "🎁 Gift 3: May God gives you Strength on hard days",
    "🎁 Gift 4: God definitely give you Success in everything you try"
];

let giftIndex = 0;

function nextGift() {
    if (giftIndex < gifts.length) {
        document.getElementById("gift").innerText = gifts[giftIndex];
        giftIndex++;
    }

    if (giftIndex === gifts.length) {
        document.getElementById("giftBtn").disabled = true;
        document.getElementById("toLetterBtn").style.display = "inline-block";
    }
}

/* =========================
   LETTER (LINE BY LINE)
========================= */
const letterLines = [
    "Dear Rosy,",
    "This is just a small page, but the care behind it is real.",
    "Aji se dino ro katha mane pade jedino first tome msg karithilo mote , sedinothu aji jaen gote bahut close friend hei paricha",
    "tomo soh kichi bi aram se share karipare , bahut bhol lage tomo soh katha hele , mood kharab thile thik heijae",
    "You have been a constant source of positivity.",
    "You stand strong even when life is unfair.",
    "Never forget how special you are.",
    "Thank you so much for your constant support, Thanks a lot",
    "I’m grateful to call you my best friend.",
    "Happy Birthday once again 🌸",
    "— Gudu"
];

let lineIndex = 0;

function nextLine() {
    if (lineIndex < letterLines.length) {
        document.getElementById("letterText").innerHTML +=
            letterLines[lineIndex] + "<br>";
        lineIndex++;
    }
}

/* =========================
   BACKGROUND MUSIC
========================= */
const music = new Audio("music.mp3");
music.loop = true;
let musicPlaying = false;

function toggleMusic() {
    if (!musicPlaying) {
        music.play();
        musicPlaying = true;
    } else {
        music.pause();
        musicPlaying = false;
    }
}

/* =========================
   PHOTO SLIDESHOW
========================= */
const photos = ["photo1.jpg", "photo2.jpg", "photo3.jpg"];
let photoIndex = 0;

setInterval(() => {
    const slide = document.getElementById("slide");
    if (!slide) return;

    slide.style.opacity = 0;

    setTimeout(() => {
        photoIndex = (photoIndex + 1) % photos.length;
        slide.src = photos[photoIndex];
        slide.style.opacity = 1;
    }, 1500);
}, 7000);

/* =========================
   CONFETTI
========================= */
function startConfetti() {
    for (let i = 0; i < 80; i++) {
        const conf = document.createElement("div");
        conf.className = "confetti";
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.background =
            ["#ff5fa2", "#ffd700", "#7fffd4", "#ff9966"]
            [Math.floor(Math.random() * 4)];
        conf.style.animationDuration = (2 + Math.random() * 3) + "s";
        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), 5000);
    }
}

/* =========================
   CAKE CUT (ONE TIME ONLY)
========================= */function cutCake() {
    const cake = document.querySelector(".cake");
    if (!cake) return;

    // Stop multiple cuts
    if (cake.classList.contains("cut")) return;

    cake.classList.add("cut");

    const slice = document.createElement("div");
    slice.className = "slice";
    cake.appendChild(slice);

    // Small vibration (mobile)
    if (navigator.vibrate) {
        navigator.vibrate(80);
    }

    // Confetti once
    startConfetti();

    // WAIT 2 seconds, then go to final page
    setTimeout(() => {
        next("final");
    }, 1800);
}
