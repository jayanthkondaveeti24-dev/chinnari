const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const landing = document.getElementById("landing");
const lovePage = document.getElementById("lovePage");
const loveText = document.getElementById("loveText");

const lines = [
  "You are very special to me 💗",
  "My care for you is pure 🤍",
  "You make my days softer 🌸",
  "My heart smiles because of you 💕"
];

let index = 0;

// Move NO button
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  loveText.textContent = lines[index];
  index = (index + 1) % lines.length;
});

// YES button
yesBtn.addEventListener("click", () => {
  landing.style.display = "none";
  lovePage.style.display = "block";
});
