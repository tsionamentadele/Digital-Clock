const clock = document.querySelector("#clock");
const dateEl = document.querySelector("#date");

function updateClock() {
  const now = new Date();

  // ---- Time ----
  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert to 12-hour format
  const timeString = `${hours.toString().padStart(2, "0")}:${minutes}:${seconds} ${ampm}`;

  // ---- Date ----
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const day = now.getDate();
  const year = now.getFullYear();

  const dateString = `${dayName}, ${monthName} ${day}, ${year}`;

  // ---- Update DOM ----
  clock.textContent = timeString;
  dateEl.textContent = dateString;

  console.log(now.getDay())
}

// Run once immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);
