// ---------------------------------------
//  CONFIG
// ---------------------------------------
const API_KEY = "80e9f1a17273be5288f3c08405edba96";

// Search elements
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

// UI references
const card = document.getElementById("result");
const icon = document.getElementById("icon");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");


// ---------------------------------------
//  MAIN: FETCH WEATHER
// ---------------------------------------
async function fetchWeather(city) {
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === "404") return showError("City not found");

    updateUI(data);

  } catch (err) {
    showError("Network error");
  }
}


// ---------------------------------------
//  UPDATE UI
// ---------------------------------------
function updateUI(data) {
  const condition = data.weather[0].main.toLowerCase();

  // Weather icon
  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  // Weather text values
  cityName.innerText = `${data.name}, ${data.sys.country}`;
  temp.innerHTML = `${Math.round(data.main.temp)}°C`;
  desc.innerText = data.weather[0].description;

  humidity.innerText = `💧 Humidity: ${data.main.humidity}%`;
  wind.innerText = `💨 Wind: ${data.wind.speed} m/s`;

  // Update visuals
  updateBackground(condition);
  updateTextMode(condition);
  updateCardText(condition);

  // Reveal card
  card.classList.remove("hidden");
}


// ---------------------------------------
//  CARD TEXT MODE (black or white)
// ---------------------------------------
function updateCardText(condition) {
  card.classList.remove("card-dark-text", "card-light-text");

  if (condition.includes("rain")) {
    card.classList.add("card-light-text"); // white text on dark bg
  } else {
    card.classList.add("card-dark-text");  // dark text on light bg
  }
}


// ---------------------------------------
//  BODY TEXT MODE (only text color)
// ---------------------------------------
function updateTextMode(condition) {
  document.body.classList.remove("text-dark", "text-light");

  if (condition.includes("rain")) {
    document.body.classList.add("text-light"); // white text
  } else {
    document.body.classList.add("text-dark");  // black text
  }
}


// ---------------------------------------
//  BACKGROUND SWITCHER
// ---------------------------------------
function updateBackground(condition) {
  document.body.classList.remove("bg-clear", "bg-rain", "bg-clouds", "bg-haze");

  if (condition.includes("clear")) {
    document.body.classList.add("bg-clear");
  }
  else if (condition.includes("rain")) {
    document.body.classList.add("bg-rain");
  }
  else if (condition.includes("cloud")) {
    document.body.classList.add("bg-clouds");
  }
  else if (condition.includes("haze") || condition.includes("mist") || condition.includes("fog")) {
    document.body.classList.add("bg-haze");
  }
  else {
    document.body.classList.add("bg-clouds");
  }
}


// ---------------------------------------
//  ERROR OUTPUT
// ---------------------------------------
function showError(message) {
  card.classList.remove("hidden");

  cityName.innerText = message;
  temp.innerText = "";
  desc.innerText = "";
  humidity.innerText = "";
  wind.innerText = "";
  icon.src = "";
}


// ---------------------------------------
//  EVENTS
// ---------------------------------------
searchBtn.addEventListener("click", () => {
  fetchWeather(cityInput.value.trim());
});

cityInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") fetchWeather(cityInput.value.trim());
});
