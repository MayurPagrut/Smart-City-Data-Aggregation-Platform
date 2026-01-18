import axios from "axios";

const countryMap = {
  in: "India",
  us: "United States",
  gb: "United Kingdom",
  fr: "France",
  de: "Germany",
  ca: "Canada",
  au: "Australia"
};

export const getCountryInfo = async (countryCode) => {
  const countryName = countryMap[countryCode.toLowerCase()] || countryCode;

  const url = `https://restcountries.com/v3.1/name/${countryName}?fullText=true`;
  const res = await axios.get(url);

  const data = res.data[0];

  return {
    name: data.name.common,
    population: data.population,
    capital: data.capital?.[0],
    region: data.region
  };
};
