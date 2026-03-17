const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;


/* GLOBAL STATS */
app.get("/api/global", async (req, res) => {
  try {
    const response = await axios.get("https://disease.sh/v3/covid-19/all");
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching global data" });
  }
});


/* COUNTRY DATA */
app.get("/api/countries", async (req, res) => {
  try {
    const response = await axios.get(
      "https://disease.sh/v3/covid-19/countries"
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching country data" });
  }
});


/* TOP 10 COUNTRIES */
app.get("/api/top10", async (req, res) => {
  try {
    const response = await axios.get(
      "https://disease.sh/v3/covid-19/countries?sort=cases"
    );

    const top10 = response.data.slice(0, 10);

    res.json(top10);
  } catch (error) {
    res.status(500).json({ message: "Error fetching top countries" });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});