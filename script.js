// ===== LUNAR NEW YEAR FALLING EFFECT =====
function createLunarNewYearEffect() {
    const snowContainer = document.getElementById('snowContainer');
    const itemCount = 40;
    // Lunar New Year themed items: peach blossoms, lanterns, lucky envelopes, bamboo, confetti, sparkles, flowers, fortune character
    const lunarItems = ['🌸', '🏮', '🧧', '🎋', '🎊', '✨', '🌺', '福'];

    for (let i = 0; i < itemCount; i++) {
        const item = document.createElement('div');
        item.className = 'snowflake';
        item.textContent = lunarItems[Math.floor(Math.random() * lunarItems.length)];
        item.style.left = Math.random() * 100 + '%';
        item.style.animationDuration = (Math.random() * 4 + 3) + 's';
        item.style.animationDelay = Math.random() * 5 + 's';
        item.style.fontSize = (Math.random() * 15 + 15) + 'px';
        item.style.opacity = Math.random() * 0.5 + 0.5;

        snowContainer.appendChild(item);
    }
}

createLunarNewYearEffect();

// ===== FIREWORKS =====
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Firework {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.particles = [];
        this.createParticles();
    }

    createParticles() {
        const particleCount = 60;
        const colors = ['#ffd700', '#ff6b9d', '#667eea', '#43e97b', '#f5576c', '#764ba2'];

        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = Math.random() * 6 + 3;

            this.particles.push({
                x: this.x,
                y: this.y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }

    update() {
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // gravity
            p.life -= 0.01;
        });

        this.particles = this.particles.filter(p => p.life > 0);
    }

    draw() {
        this.particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.fill();

            // Add glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
        });
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }
}

let fireworks = [];
let isFireworksActive = false;

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    fireworks.forEach((fw, index) => {
        fw.update();
        fw.draw();

        if (fw.particles.length === 0) {
            fireworks.splice(index, 1);
        }
    });

    if (isFireworksActive || fireworks.length > 0) {
        requestAnimationFrame(animateFireworks);
    }
}

function launchFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;
    fireworks.push(new Firework(x, y));
}

function startFireworks() {
    isFireworksActive = true;
    animateFireworks();

    // Launch multiple waves of fireworks
    const launchInterval = setInterval(() => {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => launchFirework(), i * 200);
        }
    }, 800);

    // Stop after 8 seconds
    setTimeout(() => {
        isFireworksActive = false;
        clearInterval(launchInterval);
    }, 8000);
}

// ===== GIFT BOX INTERACTION =====
const giftBox = document.getElementById('giftBox');
const giftSection = document.getElementById('giftSection');
const cardSection = document.getElementById('cardSection');
const greetingCard = document.getElementById('greetingCard');
const resetBtn = document.getElementById('resetBtn');

let isGiftOpened = false;
let isCardOpened = false;

giftBox.addEventListener('click', () => {
    if (!isGiftOpened) {
        openGift();
    }
});

function openGift() {
    isGiftOpened = true;

    // Add opening animation to gift box
    giftBox.classList.add('opening');

    // Start fireworks
    setTimeout(() => {
        startFireworks();
    }, 400);

    // Fade out gift section and show card
    setTimeout(() => {
        giftSection.classList.add('fade-out');
    }, 1000);

    setTimeout(() => {
        giftSection.style.display = 'none';
        cardSection.classList.remove('hidden');
    }, 1800);
}

// ===== VERTICAL CARD INTERACTION =====
greetingCard.addEventListener('click', () => {
    if (!isCardOpened) {
        greetingCard.classList.add('opened');
        isCardOpened = true;

        // Launch fireworks when card opens
        setTimeout(() => {
            for (let i = 0; i < 3; i++) {
                setTimeout(() => launchFirework(), i * 300);
            }
        }, 500);
    } else {
        greetingCard.classList.remove('opened');
        isCardOpened = false;
    }
});

// ===== RESET BUTTON =====
resetBtn.addEventListener('click', () => {
    // Reset states
    isGiftOpened = false;
    isCardOpened = false;

    // Reset classes
    giftBox.classList.remove('opening');
    giftSection.classList.remove('fade-out');
    greetingCard.classList.remove('opened');

    // Hide card and show gift
    cardSection.classList.add('hidden');
    giftSection.style.display = 'block';

    // Small firework on reset
    for (let i = 0; i < 2; i++) {
        setTimeout(() => launchFirework(), i * 200);
    }
});

// ===== INITIAL LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Press Space or Enter to open gift
    if ((e.code === 'Space' || e.code === 'Enter') && !isGiftOpened) {
        e.preventDefault();
        openGift();
    }

    // Press Space or Enter to flip card
    if ((e.code === 'Space' || e.code === 'Enter') && isGiftOpened && !giftSection.classList.contains('fade-out')) {
        e.preventDefault();
        greetingCard.click();
    }

    // Press Escape to reset
    if (e.code === 'Escape' && isGiftOpened) {
        resetBtn.click();
    }
});
