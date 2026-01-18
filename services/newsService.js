import axios from "axios";

export const getNews = async (country) => {
  const apiKey = process.env.NEWS_API_KEY;
  const url = `https://gnews.io/api/v4/top-headlines?country=${country}&token=${apiKey}`;

  const res = await axios.get(url);

  return res.data.articles.slice(0, 5).map(article => ({
    title: article.title,
    source: article.source.name
  }));
};
