// server/server.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());

// Quotes API (Mock Data)
const quotes = [
  "Success is no accident.",
  "Never give up.",
  "Keep learning.",
  "Dream big and dare to fail.",
  "Stay focused and never quit."
];
app.get('/api/quote', (req, res) => {
  const random = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[random] });
});

// Weather API (OpenWeatherMap)
app.get('/api/weather', async (req, res) => {
  try {
    const city = req.query.city || "London";
    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey) {
      console.error("API key missing");
      return res.status(500).json({ error: "Missing API key." });
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await axios.get(url);
    const data = response.data;

    // Debug log
    console.log("Weather API response:", data);

    if (!data || !data.main || !data.weather || !data.name) {
      return res.status(500).json({ error: "Incomplete weather data." });
    }

    res.json({
      temp: data.main.temp,
      description: data.weather[0].description,
      city: data.name
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not fetch weather data." });
  }
});
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
