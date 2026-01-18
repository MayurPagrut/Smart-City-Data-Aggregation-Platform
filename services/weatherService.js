import axios from "axios";

export const getWeather = async (city) => {
  // Step 1: Get latitude & longitude from geocoding
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const geoRes = await axios.get(geoUrl);

  if (!geoRes.data.results || geoRes.data.results.length === 0) {
    throw new Error("City not found");
  }

  const { latitude, longitude, name } = geoRes.data.results[0];

  // Step 2: Get weather using lat/lon
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
  const weatherRes = await axios.get(weatherUrl);

  return {
    city: name,
    temperature: weatherRes.data.current_weather.temperature,
    windSpeed: weatherRes.data.current_weather.windspeed
  };
};
