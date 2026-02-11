function createConfetti() {
    const colors = ['#ff1744', '#ff5252', '#ff6e40', '#ffab40', '#fdd835', '#9ccc65', '#4caf50', '#29b6f6', '#ab47bc'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomDelay = Math.random() * 0.5;
        const randomDuration = 2 + Math.random() * 1;
        const randomLeft = Math.random() * 100;
        
        confetti.style.backgroundColor = randomColor;
        confetti.style.left = randomLeft + '%';
        confetti.style.animationDelay = randomDelay + 's';
        confetti.style.animationDuration = randomDuration + 's';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), (randomDelay + randomDuration) * 1000);
    }
}

function showDetails() {
    const detailsDiv = document.getElementById('details');
    detailsDiv.classList.toggle('show');
    createConfetti();
}

function doNothing() {
    // No action on No button
}
