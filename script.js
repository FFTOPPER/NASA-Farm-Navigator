let day = 1;
let cropGrowth = 0.1;
let gameRunning = false;
let player = {};
const canvas = document.getElementById("farmCanvas");
const ctx = canvas.getContext("2d");

document.getElementById("startBtn").addEventListener("click", startGame);

function startGame() {
    const name = document.getElementById("playerName").value.trim();
    const location = document.getElementById("location").value.trim();
    const crop = document.getElementById("cropChoice").value;

    if (!name || !location) {
        alert("Please enter your name and location!");
        return;
    }

    player = { name, location, crop, score: 0 };
    document.getElementById("welcomeMsg").innerText = `👨‍🌾 Welcome ${name}! Managing ${crop} farm at ${location}`;
    
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");
    gameRunning = true;
    simulateWeather();
    drawFarm();
}

function simulateWeather() {
    const temp = 25 + Math.floor(Math.random() * 10);
    const rain = Math.floor(Math.random() * 20);
    const soil = Math.min(100, Math.max(30, rain * 2 + Math.random() * 20));

    document.getElementById("tempVal").textContent = temp;
    document.getElementById("rainVal").textContent = rain;
    document.getElementById("soilVal").textContent = soil;

    const feedback = document.getElementById("feedback");
    if (temp < 20 || soil < 40) feedback.textContent = "Crop needs more care 🌵";
    else feedback.textContent = "Crop is growing strong 🌿";

    drawFarm();
}

function drawFarm() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // background sky
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#a0e0ff");
    gradient.addColorStop(1, "#cceabb");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // sun animation
    ctx.beginPath();
    ctx.arc(80, 80, 40, 0, Math.PI * 2);
    ctx.fillStyle = "#FFD700";
    ctx.fill();

    // draw crop
    ctx.fillStyle = "green";
    const height = cropGrowth * 300;
    ctx.fillRect(canvas.width/2 - 25, canvas.height - height - 50, 50, height);
}

document.getElementById("waterBtn").addEventListener("click", () => {
    if (!gameRunning) return;
    cropGrowth += 0.05;
    player.score += 10;
    drawFarm();
});

document.getElementById("fertilizeBtn").addEventListener("click", () => {
    if (!gameRunning) return;
    cropGrowth += 0.08;
    player.score += 15;
    drawFarm();
});

document.getElementById("harvestBtn").addEventListener("click", () => {
    if (!gameRunning) return;
    gameRunning = false;
    document.getElementById("score").textContent = `🌾 Harvest Complete! Final Score: ${player.score}`;
});
