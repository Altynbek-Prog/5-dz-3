const day = document.getElementById("day");
const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

const formatNum = (n) => (n > 9 ? n : `0${n}`);

const deadline = new Date(2026, 1, 7,);

const timer = setInterval(() => {
  const now = new Date();
  let diff = deadline - now;

  if (diff <= 0) {
    clearInterval(timer);
    document.querySelector(".time-row").style.display = "none";
    document.getElementById("title").style.display = "none";
    document.getElementById("birthdayMessage").style.display = "block";
    return;
  }

  const days = Math.floor(diff / 1000 / 60 / 60 / 24);
  const hours = Math.floor((diff / 1000 / 60 / 60) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  day.textContent = formatNum(days);
  hour.textContent = formatNum(hours);
  minute.textContent = formatNum(minutes);
  second.textContent = formatNum(seconds);
}, 1000);
