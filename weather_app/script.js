function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "2e013e526bac4c15a1a111822262502"; 
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

  
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.error) {
                alert("City not found!");
                return;
            }

            document.getElementById("cityName").innerText =
                `${data.location.name}, ${data.location.country}`;

            document.getElementById("temperature").innerText =
                `🌡 Temperature: ${data.current.temp_c} °C`;

            document.getElementById("description").innerText =
                `☁ Condition: ${data.current.condition.text}`;

            document.getElementById("humidity").innerText =
                `💧 Humidity: ${data.current.humidity}%`;

            document.getElementById("wind").innerText =
                `🌬 Wind Speed: ${data.current.wind_kph} kph`;
        })
        .catch(error => {
            alert("Error fetching data");
            console.log(error);
        });
}