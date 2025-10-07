function (response){
let temperatureElement= document.querySelector("#temperature");
let temperature=  temperatureElement.innerHTML = response.data.temeprature.current;
temperatureElement.innerHTML= Math.round.temperature;
cityElement.innerHTML= response.data.city;
}

function searchCity (city){
  let apiKey = "137tbd11fb6e495a5570dofc60ef610d";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
  axios.get(apiUrl).then(refreshWeather);

}


function handleSearchSubmit(event) {
    event.preventDefault();
    let searchInput= document.querySelector("#search-form-input");
    console.log(searchInput.value);
    let cityElement= document.querySelector("#weather-city");
    cityElement.innerHTML = searchInput.value;
    searchCity(searchInput.value);
}

let searchFormElement = document.querySelector("#search-form");
searchFormElement.addEventListener("submit",handleSearchSubmit);

searchCity("Rome");