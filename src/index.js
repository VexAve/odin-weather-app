import "./styles.css";

const getWeather = async (location) => {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location.replace(" ", "%20")}?unitGroup=us&key=48KDH95CBFBEEUM6ZJGPPKF53&contentType=flatjson`,
  );
  const data = await response.json();
  console.log(data);
  const { conditions, dew, feelslike, humidity, icon, pressure, temp } =
    data.currentConditions;
  return { conditions, dew, feelslike, humidity, icon, pressure, temp };
};

const input = document.querySelector("input");
const button = document.querySelector("button");
const select = document.querySelector("select");
const div = document.querySelector("div");
const img = document.querySelector("img");

const convertTemp = (temp) => {
  return ((temp - 32) * 5/9).toFixed(2);
};

const displayWeather = (data) => {
  const fahrenheitSelected = select.value === "fahrenheit";

  div.innerHTML = `
    Conditions: ${data.conditions}<br>
    Dew Point: ${fahrenheitSelected ? data.dew : convertTemp(data.dew)}&deg;${fahrenheitSelected ? "F" : "C"}<br>
    Feels Like: ${fahrenheitSelected ? data.feelslike : convertTemp(data.feelslike)}&deg;${fahrenheitSelected ? "F" : "C"}<br>
    Humidity: ${data.humidity}%<br>
    Sea Level Pressure: ${data.pressure} mb<br>
    Temperature: ${fahrenheitSelected ? data.temp : convertTemp(data.temp)}&deg;${fahrenheitSelected ? "F" : "C"}
  `;
};

const getGIF = async (icon) => {
  const response = await fetch(`https://api.giphy.com/v1/gifs/translate?api_key=lSzvUnUwlaAV8WMCudmQ4mvY1B7O4Cw4&s=${icon}`);
  const data = await response.json();
  img.src = data.data.images.original.url;
};

let weatherData;

button.addEventListener("click", async () => {
  weatherData = await getWeather(input.value);
  displayWeather(weatherData);
  getGIF(weatherData.icon);
});

select.addEventListener("change", async () => {
  displayWeather(weatherData);
});