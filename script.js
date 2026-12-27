// MENGAMBIL ELEMENT HTML
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const apologyPage = document.getElementById("apologyPage");
const finalPage = document.getElementById("finalPage");

const message = document.getElementById("message");

let noCount = 0;


// KUMPULAN RAYUAN
const rayuan = [
    "MAAPIIIN",
    "PLISSS",
    "PPLLLLLIIIIISSSSSSS",
    "PPPPPPPPPPPPPPLLLLLLLLLLLLLEEEEEEEEEEEAAAAAAAAAAAASSSSSSSSSSSSEEEEEEEEEEEEEE 🥺🥺🥺🥺🥺🥺",
    ";(",
    "kasihanilah ak 🥺🥺🥺"
];


// FUNGSI MENGGESER TOMBOL GA
function geserTombol() {

    const x = Math.random() * 70 - 35;
    const y = Math.random() * 50 - 25;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

}


// TOMBOL GA KABUR SAAT HOVER
noBtn.addEventListener("mouseenter", () => {

    if (window.matchMedia("(hover: hover)").matches) {
        geserTombol();
    }

});


// KALAU TOMBOL GA DIPENCET
noBtn.addEventListener("click", () => {

    message.textContent = rayuan[
        Math.min(noCount, rayuan.length - 1)
    ];

    noCount++;

    geserTombol();

});


// KALAU TOMBOL IYA DIPENCET
yesBtn.addEventListener("click", () => {

    apologyPage.classList.add("hidden");

    finalPage.classList.remove("hidden");

    // HUJAN HATI
    for (let i = 0; i < 35; i++) {

        setTimeout(buatHati, i * 100);

    }

});


// MEMBUAT ANIMASI HATI
function buatHati() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const emojis = ["💗", "💖", "💕", "💞", "❤️"];

    heart.innerHTML = emojis[
        Math.floor(Math.random() * emojis.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (3 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 6500);

}


// HATI MUNCUL TERUS DI BACKGROUND
setInterval(buatHati, 700);