const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('spin-btn');
const modal = document.getElementById('result-modal');
const prizeText = document.getElementById('prize-text');
const acceptBtn = document.getElementById('accept-btn');

const prizes = [
    { label: "Dua", color: "#065f46", weight: 45 },
    { label: "2 tk", color: "#047857", weight: 30 },
    { label: "5 tk", color: "#059669", weight: 15 },
    { label: "10 tk", color: "#10b981", weight: 10 },
    { label: "50 tk", color: "#34d399", weight: 0 },
    { label: "100 tk", color: "#fbbf24", weight: 0 }
];

let currentRotation = 0;
const spinDuration = 4000; 

canvas.style.transition = `transform ${spinDuration}ms cubic-bezier(0.15, 0, 0.15, 1)`;

function drawWheel() {
    const totalPrizes = prizes.length;
    const arc = (2 * Math.PI) / totalPrizes;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    prizes.forEach((prize, i) => {
        const angle = i * arc;

        ctx.fillStyle = prize.color;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, centerX, angle, angle + arc);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.1)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle + arc / 2);
        ctx.fillStyle = "#fff";
        ctx.textAlign = "right";
        ctx.font = "bold 16px Arial";
        ctx.fillText(prize.label, centerX - 20, 10);
        ctx.restore();
    });
}

spinBtn.addEventListener('click', () => {
    spinBtn.disabled = true;

    const totalWeight = prizes.reduce((sum, p) => sum + p.weight, 0);
    let rand = Math.random() * totalWeight;
    let selectedIndex = 0;

    for (let i = 0; i < prizes.length; i++) {
        if (rand < prizes[i].weight) {
            selectedIndex = i;
            break;
        }
        rand -= prizes[i].weight;
    }

    const sliceAngle = 360 / prizes.length;
    const targetSliceCenter = (selectedIndex * sliceAngle) + (sliceAngle / 2);
    const rotationToLand = (360 - targetSliceCenter + 270) % 360;
    
    const extraSpins = 1800; 
    const currentAngleOffset = currentRotation % 360;
    currentRotation += extraSpins + rotationToLand - currentAngleOffset;

    canvas.style.transform = `rotate(${currentRotation}deg)`;

    setTimeout(() => {
        const won = prizes[selectedIndex].label;
        prizeText.innerText = won === "Dua" ? "You have won: Unlimited Dua!" : `You have won: ${won}!`;
        acceptBtn.innerText = won === "Dua" ? "Accept Dua" : "Accept Salami";
        modal.style.display = "flex";
    }, spinDuration);
});

acceptBtn.addEventListener('click', () => {
    modal.style.display = "none";
    spinBtn.disabled = false;
});

drawWheel();