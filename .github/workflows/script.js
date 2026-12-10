
const surprises = [
  "May your Christmas be full of happiness! 🎄",
  "Someone appreciates having you as a friend! ❤️",
  "What is your favourite Christmas memory?",
  "Keep smiling. You deserve good things! ⭐",
  "Wishing you success in everything you do!",
  "May your dreams come true! 🎁",
  "Send someone a kind message today!",
  "Friendship makes life more beautiful.",
  "You make a difference!",
  "Enjoy every little moment this Christmas.",
  "May happiness follow you everywhere!",
  "Never stop believing in yourself!",
  "What's one thing you're grateful for?",
  "Wishing you peace and joy!",
  "Keep spreading positive energy!",
  "Christmas is better with good friends!",
  "You are appreciated!",
  "Make someone laugh today!",
  "Here's to amazing memories!",
  "Believe in your potential!",
  "Sending you festive wishes!",
  "May the new year bring opportunities!",
  "Stay blessed and keep shining!",
  "Merry Christmas from P4wins! 🎅"
];

const calendar = document.getElementById("calendar");
const card = document.getElementById("messageCard");

surprises.forEach((message, index) => {
  const door = document.createElement("button");

  door.className = "door";
  door.innerHTML = `${index + 1}<span>🎁</span>`;
  door.setAttribute("aria-label", `Open door ${index + 1}`);

  door.addEventListener("click", () => {
    document.querySelectorAll(".door").forEach(item => {
      item.classList.remove("opened");
    });

    door.classList.add("opened");

    document.getElementById("messageTitle").textContent =
      `🎄 Door ${index + 1} is open!`;

    document.getElementById("messageText").textContent = message;

    card.classList.add("show");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  calendar.appendChild(door);
});

document.getElementById("closeMessage").addEventListener("click", () => {
  card.classList.remove("show");
});

document.getElementById("messageForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("friendName").value.trim();
  const message = document.getElementById("friendMessage").value.trim();

  if (!name || !message) return;

  // This demo does not send or store messages online.
  // A backend is needed for real submissions.

  document.getElementById("formStatus").textContent =
    "Thanks for writing a message! Online delivery is not connected yet. ❤️";

  event.target.reset();
});
