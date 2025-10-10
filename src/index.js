function refreshWeather(response) {
  let temperatureElement = document.querySelector("#temperature");
  let temperature = Math.round(response.data.temperature.current);
  temperatureElement.innerHTML = temperature;

  document.querySelector("#weather-description").innerHTML =
    response.data.condition.description;
  document.querySelector("#humidity").innerHTML =
    response.data.temperature.humidity;
  document.querySelector("#wind").innerHTML = Math.round(
    response.data.wind.speed
  );
  document.querySelector("#weather-city").innerHTML = response.data.city;

  let date = new Date(response.data.time * 1000);
  document.querySelector("#time").innerHTML = formatDate(date);

  document.querySelector("#icon").innerHTML = `
    <img src="${response.data.condition.icon_url}" alt="Weather icon" />
  `;
}

function formatDate(date) {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const day = days[date.getDay()];
  let hours = date.getHours();
  let minutes = date.getMinutes();

  if (hours < 10) hours = `0${hours}`;
  if (minutes < 10) minutes = `0${minutes}`;

  return `${day}, ${hours}:${minutes}`;
}

function searchCity(city) {
  const apiKey = "137tbd11fb6e495a5570dofc60ef610d";
  const apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;

  axios
    .get(apiUrl)
    .then(refreshWeather)
    .catch((error) => {
      alert("City not found. Please try another one.");
      console.error(error);
    });
}

function handleSearchSubmit(event) {
  event.preventDefault();
  const searchInput = document.querySelector("#search-form-input");
  searchCity(searchInput.value.trim());
}

document
  .querySelector("#search-form")
  .addEventListener("submit", handleSearchSubmit);


searchCity("Rome");


