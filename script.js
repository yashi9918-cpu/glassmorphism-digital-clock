
const timeElement = document.getElementById("time");
const ampmElement = document.getElementById("ampm");
const dateElement = document.getElementById("date");
const toggleButton = document.getElementById("formatToggle");

const hourHand = document.getElementById("hourHand");
const minuteHand = document.getElementById("minuteHand");
const secondHand = document.getElementById("secondHand");

let is24Hour = false;

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const ampm = hours >= 12 ? "PM" : "AM";

  // Convert time into 12-hour format
  let displayHours = hours;

  if (!is24Hour) {
    displayHours = hours % 12 || 12;
  }

  const formattedHours = String(displayHours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  timeElement.textContent =
    `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;

  ampmElement.textContent = is24Hour ? "24-HOUR FORMAT" : ampm;
  ampmElement.style.display = is24Hour ? "block" : "block";

  // Display date
  dateElement.textContent = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Update analog clock hands
  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  secondHand.style.transform =
    `translateX(-50%) rotate(${secondAngle}deg)`;

  minuteHand.style.transform =
    `translateX(-50%) rotate(${minuteAngle}deg)`;

  hourHand.style.transform =
    `translateX(-50%) rotate(${hourAngle}deg)`;
}

// Switch between 12-hour and 24-hour formats
toggleButton.addEventListener("click", function () {
  is24Hour = !is24Hour;

  toggleButton.textContent = is24Hour
    ? "Switch to 12-hour"
    : "Switch to 24-hour";

  updateClock();
});

// Update clock every second
updateClock();
setInterval(updateClock, 1000);
