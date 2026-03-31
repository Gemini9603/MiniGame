const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Make canvas responsive
canvas.width = window.innerWidth * 0.9;
canvas.height = window.innerHeight * 0.7;

let score = 0;

// Player
let player = {
  x: canvas.width / 2 - 25,
  y: canvas.height - 40,
  width: 50,
  height: 20
};

let items = [];

// Vibes (CUSTOMIZE!!)
const goodVibes = [
  { text: "You’re amazing 💖", img: "images/good1.jpg" },
  { text: "Proud of you 😌", img: "images/good1.jpg" }
];

const badVibes = [
  { text: "Deadline tomorrow 💀", img: "images/bad1.jpg" },
  { text: "You forgot your assignment 😭", img: "images/bad1.jpg" }
];

// Touch controls
canvas.addEventListener("touchmove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const touch = e.touches[0];
  const touchX = touch.clientX - rect.left;

  player.x = touchX - player.width / 2;
});

// Spawn items
function spawnItem() {
  const isGood = Math.random() > 0.4;

  const vibe = isGood
    ? goodVibes[Math.floor(Math.random() * goodVibes.length)]
    : badVibes[Math.floor(Math.random() * badVibes.length)];

  items.push({
    x: Math.random() * (canvas.width - 30),
    y: 0,
    size: 25,
    type: isGood ? "good" : "bad",
    data: vibe
  });
}

// Game loop
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw player
  ctx.fillStyle = "blue";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  items.forEach((item, index) => {
    item.y += 3;

    ctx.fillStyle = item.type === "good" ? "green" : "red";
    ctx.fillRect(item.x, item.y, item.size, item.size);

    // Collision
    if (
      item.y + item.size > player.y &&
      item.x < player.x + player.width &&
      item.x + item.size > player.x
    ) {
      if (item.type === "good") score += 10;
      else score -= 5;

      document.getElementById("score").innerText = "Score: " + score;

      showPopup(item.data.text, item.data.img);

      items.splice(index, 1);
    }
  });

  requestAnimationFrame(update);
}

// Popup
function showPopup(text, img) {
  document.getElementById("popup-text").innerText = text;
  document.getElementById("popup-img").src = img;
  document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}

// Start
setInterval(spawnItem, 1000);
update();