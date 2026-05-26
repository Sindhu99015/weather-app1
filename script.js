let apiKey = "0e3360a616b59c02bbbf79812e4b892e";

let city = "Bangalore";

async function getWeather(cityName) {

    let weatherURL =
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    let forecastURL =
    `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric`;

    let weatherResponse = await fetch(weatherURL);
    let weatherData = await weatherResponse.json();

    let forecastResponse = await fetch(forecastURL);
    let forecastData = await forecastResponse.json();

    // Current Weather
    document.getElementById("city").innerText =
    weatherData.name;

    document.getElementById("temp").innerText =
    Math.round(weatherData.main.temp) + "°C";

    document.getElementById("condition").innerText =
    weatherData.weather[0].main;

    document.getElementById("humidity").innerText =
    weatherData.main.humidity + "%";

    document.getElementById("wind").innerText =
    weatherData.wind.speed + " km/h";

    // Air Quality
    document.getElementById("aqi").innerText =
    "Good";

    // Precipitation
    document.getElementById("rain").innerText =
    (forecastData.list[0].pop * 100).toFixed(0) + "%";

    // Hourly Forecast
    let hourlyContainer =
    document.getElementById("hourly");

    hourlyContainer.innerHTML = "";

    for(let i = 0; i < 8; i++) {

        let item = forecastData.list[i];

        let time =
        item.dt_txt.split(" ")[1].substring(0,5);

        let temp =
        Math.round(item.main.temp);

        hourlyContainer.innerHTML += `
        <div class="hour-box">
            <h4>${time}</h4>
            <p>${temp}°C</p>
        </div>
        `;
    }

    // Weekly Forecast
    let weeklyContainer =
    document.getElementById("weekly");

    weeklyContainer.innerHTML = "";

    for(let i = 0; i < forecastData.list.length; i += 8) {

        let item = forecastData.list[i];

        let date = new Date(item.dt_txt);

        let day =
        date.toLocaleDateString("en-US", {
            weekday: "long"
        });

        let temp =
        Math.round(item.main.temp);

        weeklyContainer.innerHTML += `
        <div class="day">
            <span>${day}</span>
            <span>${temp}°C</span>
        </div>
        `;
    }
}

// Search Function
function searchWeather(){

    let cityName =
    document.getElementById("search").value;

    getWeather(cityName);
}

// Default City
getWeather(city);