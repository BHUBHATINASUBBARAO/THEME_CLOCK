  
const hourElement = document.querySelector(".hour");
const minuteElement = document.querySelector(".minute");
const secondElement = document.querySelector(".second");
const timeElement = document.querySelector(".time");
const dateElement = document.querySelector(".date");
const toggle = document.querySelector(".toggle");
const html = document.querySelector("html");

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

toggle.addEventListener("click", (e) => {
  if (html.classList.contains("dark")) {
    html.classList.remove("dark");
    e.target.innerHTML = "Dark mode";
  } else {
    html.classList.add("dark");
    e.target.innerHTML = "Light mode";
  }
});

// Maps a number from one range to another
const scale = (num, in_min, in_max, out_min, out_max) => {
  return ((num - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
};

const setTime = () => {
  const now = new Date();
  const date = now.getDate();
  const month = now.getMonth();
  const day = now.getDay();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? "PM" : "AM";
  const hoursForClock = hours % 12;

  // Fix: Use correct ranges for minute and second hands, and smooth hour hand
  const hourDegrees = scale(hoursForClock + minutes / 60, 0, 12, 0, 360);
  const minuteDegrees = scale(minutes + seconds / 60, 0, 60, 0, 360);
  const secondDegrees = scale(seconds, 0, 60, 0, 360);

  hourElement.style.transform = `translate(-50%, -100%) rotate(${hourDegrees}deg)`;
  minuteElement.style.transform = `translate(-50%, -100%) rotate(${minuteDegrees}deg)`;
  secondElement.style.transform = `translate(-50%, -100%) rotate(${secondDegrees}deg)`;

  timeElement.innerHTML = `${hoursForClock === 0 ? 12 : hoursForClock}:${
    minutes < 10 ? `0${minutes}` : minutes
  } ${ampm}`;
  dateElement.innerHTML = `${days[day]}, ${months[month]} <span class="circle">${date}</span>`;
};
setTime();
setInterval(setTime, 1000);
