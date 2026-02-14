onload = () => {
    const c = setTimeout(() => {
        document.body.classList.remove("not-loaded");
        clearTimeout(c);
    }, 1000);

    // Start floating hearts after character entrance
    setTimeout(createHearts, 3000);
};

/* ============================================
   Floating Hearts — ported from p1
   ============================================ */
function createHearts() {
    const heartsContainer = document.createElement('div');
    heartsContainer.classList.add('hearts-container');
    document.body.appendChild(heartsContainer);

    function spawnHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');

        const size = Math.random() * 15 + 8;
        const left = Math.random() * 100;
        const duration = Math.random() * 4 + 5;
        const delay = Math.random() * 0.5;
        const drift = (Math.random() - 0.5) * 80;
        const opacity = Math.random() * 0.4 + 0.2;

        heart.style.cssText = `
            left: ${left}%;
            width: ${size}px;
            height: ${size}px;
            --drift: ${drift}px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            opacity: ${opacity};
        `;

        const colors = ['#ff4d6d', '#ff6b8a', '#c9184a', '#ff85a1', '#ff0a54', '#ff477e'];
        heart.style.setProperty('--heart-color', colors[Math.floor(Math.random() * colors.length)]);

        heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), (duration + delay) * 1000);
    }

    function heartLoop() {
        spawnHeart();
        setTimeout(heartLoop, Math.random() * 1200 + 400);
    }

    // Initial burst
    for (let i = 0; i < 5; i++) {
        setTimeout(spawnHeart, i * 300);
    }
    heartLoop();
}
