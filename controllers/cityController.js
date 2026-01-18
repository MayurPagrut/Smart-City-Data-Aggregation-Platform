import { getWeather } from "../services/weatherService.js";
import { getNews } from "../services/newsService.js";
import { getCountryInfo } from "../services/countryService.js";
import { getCrypto } from "../services/cryptoService.js";
export const getCityDashboard = async (req, res) => {
  try {
    const { city, country } = req.query;

    if (!city || !country) {
      return res.status(400).json({ message: "City and country required" });
    }

    const results = await Promise.allSettled([
      getWeather(city),
      getNews(country),
      getCountryInfo(country),
      getCrypto()
    ]);

    const [weather, news, countryInfo, crypto] = results.map(r =>
      r.status === "fulfilled" ? r.value : null
    );

    res.json({
      city,
      weather,
      news,
      countryInfo,
      crypto
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch city data" });
  }
};


// export const getCityDashboard = async (req, res) => {
//   try {
//     const { city, country } = req.query;

//     if (!city || !country) {
//       return res.status(400).json({ message: "City and country required" });
//     }
//     let weather, news, countryInfo, crypto;

// try {
//   weather = await getWeather(city);
// } catch (e) {
//   console.log("Weather API failed:", e.response?.status);
// }

// try {
//   news = await getNews(country);
// } catch (e) {
//   console.log("News API failed:", e.response?.status);
// }

// try {
//   countryInfo = await getCountryInfo(country);
// } catch (e) {
//   console.log("Country API failed:", e.response?.status);
// }

// try {
//   crypto = await getCrypto();
// } catch (e) {
//   console.log("Crypto API failed:", e.response?.status);
// }

// res.json({ weather, news, countryInfo, crypto });


//     res.json({
//       city,
//       weather,
//       news,
//       countryInfo,
//       crypto
//     });
//   } catch (error) {
//   console.error(error.message);
//   res.status(500).json({ error: error.message });
// }

// };
