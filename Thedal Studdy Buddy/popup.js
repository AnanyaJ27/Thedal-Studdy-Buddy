
const xpCount = document.getElementById("xpCount");
const coinCount = document.getElementById("coinCount");
const flashcardsBtn = document.getElementById("generateFlashcardsBtn");
const dabba = document.querySelector(".dabba");
const xpFill = document.querySelector(".xp-fill");



let xp = 0;
let coins = 0;
const xpMax = 100;


function updateStats() {
  xpCount.textContent = xp;
  coinCount.textContent = coins;

  const fillPercent = Math.min((xp / xpMax) * 100, 100);
  xpFill.style.width = `${fillPercent}%`;
}

// 🐈 Cat animation + XP gain
const catVideo = document.getElementById("catVideo");
catVideo.addEventListener("click", () => {
  xp = Math.min(xp + 5, xpMax);
  updateStats();
});

flashcardsBtn.addEventListener("click", () => {
  let flashcardSection = document.getElementById("flashcard-section");

  if (!flashcardSection) {
    flashcardSection = document.createElement("div");
    flashcardSection.id = "flashcard-section";
    flashcardSection.style.marginTop = "10px";
    flashcardSection.style.background = "#fff";
    flashcardSection.style.border = "2px solid #333";
    flashcardSection.style.borderRadius = "8px";
    flashcardSection.style.padding = "8px";
    flashcardSection.style.fontSize = "9px";
    flashcardSection.style.textAlign = "left";
    flashcardSection.style.lineHeight = "1.4";

    flashcardSection.innerHTML = `
      <p><strong>📘 How to use:</strong></p>
      <p>1️⃣ Open a PDF in another browser tab.</p>
      <p>2️⃣ Click “Scan Document”.</p>
      <p>3️⃣ We'll generate flashcards (AI feature coming soon!).</p>
      <hr>
      <p><strong>Example Flashcards:</strong></p>
      <ul>
        <li>Q1: What is a variable?</li>
        <li>Q2: Define a function.</li>
        <li>Q3: What is the purpose of loops?</li>
      </ul>
    `;

    dabba.appendChild(flashcardSection);
  } else {
    flashcardSection.style.display =
      flashcardSection.style.display === "none" ? "block" : "none";
  }

  xp = Math.min(xp + 10, xpMax);
  coins += 2;
  updateStats();

});
document.addEventListener("DOMContentLoaded", () => {
  const usernameInput = document.getElementById("usernameInput");
  const saveNameBtn = document.getElementById("saveNameBtn");
  const nameEntryDiv = document.querySelector(".name-entry");
  const greetingHeader = document.querySelector(".gamification h2");

  // Load saved name
  const savedName = localStorage.getItem("studyBuddyUsername");
  if (savedName) {
    greetingHeader.textContent = `🐾 Sup, ${savedName}`;
    nameEntryDiv.style.display = "none"; // Hide input if name exists
  }

  // Save new name
  saveNameBtn.addEventListener("click", () => {
    const newName = usernameInput.value.trim();
    if (newName) {
      localStorage.setItem("studyBuddyUsername", newName);
      greetingHeader.textContent = `🐾 Sup, ${newName}`;
      nameEntryDiv.style.display = "none"; // Hide input after saving
    }
  });
  const changeNameBtn = document.getElementById("changeNameBtn");
  changeNameBtn.addEventListener("click", () => {
    localStorage.removeItem("studyBuddyUsername");
    nameEntryDiv.style.display = "block";
    usernameInput.value = "";
    greetingHeader.textContent = "🐾 Sup";
  });

});





updateStats();
