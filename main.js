// Time
function getLocalTime() {
  const options = {
    timeZone: 'Europe/London',
    hour12: true,
    hour: 'numeric',
    minute: 'numeric',
  };

  const localTime = new Date().toLocaleTimeString('en-US', options);
  return localTime;
}

function updateLocalTime() {
  const localTimeElement = document.getElementById('localTime');
  if (localTimeElement) {
    const timeString = getLocalTime();
    const blinkingTimeString = timeString.replace(/:/g, '<span class="blink">:</span>');
    localTimeElement.innerHTML = blinkingTimeString;
  }

}

window.onload = function () {
  updateLocalTime();
};

setInterval(updateLocalTime, 2000);

// Footer
var currentYear = new Date().getFullYear();

var yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.innerHTML = '&copy; ' + currentYear + ' yuhang lu.';
}
