const inputSearch = document.getElementById("input-box");
const button = document.getElementById("btn");

const API = "c297194f4d893a5679a58ad0f5a5b7c0";

async function getWeather() {
  const cityName = inputSearch.value;
  if (cityName === "") {
    return;
  }
  inputSearch.value = "";
  try {
    const APIURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API}&units=metric`;
    const response = await fetch(APIURL);
    var result = await response.json();

    document.getElementById("humidity").innerHTML = result.main.humidity + `%`;
    document.getElementById("temp").innerHTML = result.main.temp + ` °C`;
    document.getElementById("city").innerHTML = result.name;
    document.getElementById("wind").innerHTML = result.wind.speed + `km/h`;
    console.log(result);

    const weather = result.weather[0].main;
    console.log(weather);

    document.getElementById('weather').style.display = 'block';

    if(weather == 'Clouds'){
        document.getElementById('weather-icon').src = 'images/clouds.png';
    }else if(weather == 'Clear'){
        document.getElementById('weather-icon').src = 'images/clear.png';
    }
    else if(weather == 'Mist'){
        document.getElementById('weather-icon').src = 'images/mist.png';
    }
    else if(weather == 'Rain'){
        document.getElementById('weather-icon').src = 'images/rain.png';
    }
    else if(weather == 'Snow'){
        document.getElementById('weather-icon').src = 'images/snow.png';
    }
  } catch (e) {
    alert("Some Thing Went Wrong");
  }
}

button.addEventListener("click", () => {
  getWeather();
});
