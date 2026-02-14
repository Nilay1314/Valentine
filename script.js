const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const heartsContainer = document.getElementById('heartsContainer');

const messages = [
    "Oh no? My heart wasn’t ready for that 🥺",
    "Are you absolutely sure, Abha? 😌",
    "But we’d look so cute together ❤️",
    "Hmm… destiny says otherwise 😉",
    "That answer seems suspicious ✨"
];

let msgIndex = 0;

/* Floating Hearts */
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);

/* ✅ TETHERED MOVEMENT (Stays near text, no overlap) */
function moveNoButton() {
    noBtn.textContent = messages[msgIndex];
    msgIndex = (msgIndex + 1) % messages.length;

    // We define the movement area based on the button's parent (the .buttons div)
    const container = document.querySelector('.buttons');
    const rect = container.getBoundingClientRect();

    // Set the limits so it stays inside the glass card (20% to 80% width)
    const minX = -100; 
    const maxX = 100;
    const minY = -50;
    const maxY = 50;

    let newX, newY;

    // Generate a position, but ensure it's not "0,0" (which is where Yes is)
    do {
        newX = (Math.random() * (maxX - minX) + minX);
        newY = (Math.random() * (maxY - minY) + minY);
    } while (Math.abs(newX) < 50 && Math.abs(newY) < 30); // Prevent overlapping the center

    // Apply the translation
    noBtn.style.position = "relative";
    noBtn.style.transform = `translate(${newX}px, ${newY}px)`;
    noBtn.style.transition = "0.3s ease";
}

// Moves on hover AND click for that "dodging" effect you liked
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('click', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

/* YES → PAGE 2 */
yesBtn.addEventListener('click', () => {
    window.location.href = "page2.html";
});