const apiKey = "da2d6d355c7a21cf5c6dd3782de58e71";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const themeBtn = document.getElementById("themeBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");
const visibility = document.getElementById("visibility");
const weatherIcon = document.getElementById("weatherIcon");
const dateTime = document.getElementById("dateTime");
const forecastContainer = document.getElementById("forecastContainer");
const errorMessage = document.getElementById("errorMessage");
const loading = document.getElementById("loading");

async function getWeather(city) {

    try {

        loading.style.display = "block";
        errorMessage.textContent = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
const forecastResponse = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
);

const forecastData = await forecastResponse.json();


        cityName.textContent =
            `${data.name}, ${data.sys.country}`;

        temperature.textContent =
            Math.round(data.main.temp) + "°C";

        feelsLike.textContent =
            Math.round(data.main.feels_like) + "°C";

        humidity.textContent =
            data.main.humidity + "%";

        windSpeed.textContent =
            data.wind.speed + " km/h";

        visibility.textContent =
            (data.visibility / 1000).toFixed(1) + " km";

        condition.textContent =
            data.weather[0].description;

        dateTime.textContent =
            new Date().toLocaleString();

        const icon =
            data.weather[0].icon;

        weatherIcon.innerHTML =
            `<img src="https://openweathermap.org/img/wn/${icon}@2x.png">`;
forecastContainer.innerHTML = "";

for (let i = 0; i < forecastData.list.length; i += 8) {

    const day = forecastData.list[i];

    forecastContainer.innerHTML += `
        <div class="forecast-card">
            <h4>${new Date(day.dt_txt).toLocaleDateString()}</h4>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">
            <p>${Math.round(day.main.temp)}°C</p>
        </div>
    `;

}
    }catch (err) {

        errorMessage.textContent =
            "❌ City not found or network error.";

    } finally {

        loading.style.display = "none";

    }

}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {

        alert("Please enter a city name.");

        return;

    }

    getWeather(city);

});

cityInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        searchBtn.click();

    }

});
locationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {
        alert("Geolocation not supported.");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        loading.style.display = "block";

        try {

            // Current Weather
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
            );

            const data = await response.json();

            // 5-Day Forecast
            const forecastResponse = await fetch(
                `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
            );

            const forecastData = await forecastResponse.json();

            cityName.textContent = `${data.name}, ${data.sys.country}`;
            temperature.textContent = Math.round(data.main.temp) + "°C";
            feelsLike.textContent = Math.round(data.main.feels_like) + "°C";
            humidity.textContent = data.main.humidity + "%";
            windSpeed.textContent = data.wind.speed + " km/h";
            visibility.textContent = (data.visibility / 1000).toFixed(1) + " km";
            condition.textContent = data.weather[0].description;
            dateTime.textContent = new Date().toLocaleString();

            weatherIcon.innerHTML =
                `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">`;

            // Forecast Cards
            forecastContainer.innerHTML = "";

            for (let i = 0; i < forecastData.list.length; i += 8) {

                const day = forecastData.list[i];

                forecastContainer.innerHTML += `
                    <div class="forecast-card">
                        <h4>${new Date(day.dt_txt).toLocaleDateString()}</h4>
                        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">
                        <p>${Math.round(day.main.temp)}°C</p>
                    </div>
                `;
            }

        } catch (err) {
            errorMessage.textContent = "❌ Unable to fetch location weather.";
        } finally {
            loading.style.display = "none";
        }

    });

});




themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark")
        ? "☀️"
        : "🌙";

});
function startApp() {
    document.getElementById("welcomeScreen").style.display = "none";
}