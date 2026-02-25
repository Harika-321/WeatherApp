function getWeather() {
    let city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Enter city name");
        return;
    }

    let apiKey = "fe4e9b598a1edfdbfe147290a03d3f47";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.cod !== 200) {
                alert(data.message);
                return;
            }

            document.getElementById("location").innerText =
                data.name + ", " + data.sys.country;

            document.getElementById("temperature").innerText =
                "Temperature: " + data.main.temp + " °C";

            document.getElementById("condition").innerText =
                "Condition: " + data.weather[0].main;

            changeBackground(data.weather[0].main);
        })
        .catch(() => {
            alert("Error fetching weather data");
        });
}

/* ================= CHANGE BACKGROUND ================= */
function changeBackground(weather) {
    document.body.className = ""; // remove old classes

    if (weather === "Clear") {
        document.body.classList.add("sunny");
    }
    else if (weather === "Clouds") {
        document.body.classList.add("cloudy");
    }
    else if (weather === "Rain" || weather === "Drizzle") {
        document.body.classList.add("rainy");
    }
    else if (weather === "Snow") {
        document.body.classList.add("cold");
    }
    else {
        document.body.classList.add("cloudy");
    }
}