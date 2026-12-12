const hour_element = document.querySelector("#hour");
const min_element = document.querySelector("#min");
// const sec_element = document.querySelector("#sec");

let h = 9;
let m = 34;

function refresh_clock() {
  const date = new Date();
  const hour = ("0" + date.getHours()).slice(-2);
  const min = ("0" + date.getMinutes()).slice(-2);
  // const sec = ("0" + date.getSeconds()).slice(-2);

  hour_element.textContent = hour;
  min_element.textContent = min;

  // hour_element.textContent = ("0" + (h++ % 24 === 0 ? 24 : h % 24)).slice(-2);
  // min_element.textContent = ("0" + (m++ % 60)).slice(-2);
  // sec_element.textContent = sec;
}

// Start the clock
refresh_clock();
setInterval(refresh_clock, 500);
