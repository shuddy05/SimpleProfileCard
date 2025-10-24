function updateTime() {
  const timeElement = document.getElementById("currentTime");
  if (timeElement) {
    timeElement.textContent = Date.now();
  }
}

updateTime();

setInterval(updateTime, 1000);
