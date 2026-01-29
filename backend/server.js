const express = require("express");
const { BigQuery } = require("@google-cloud/bigquery");
const cors = require("cors");
require("dotenv").config();
const verifyUser = require("./middlewares/verifyUser");

const app = express();
app.use(cors());
app.use(express.json());

const bigquery = new BigQuery({
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS || "./bigquery_read_only_service_account.json",
});

// Endpoint to query BigQuery
app.post("/query", verifyUser, async (req, res) => {
  const { query } = req.body;

  try {
    const [rows] = await bigquery.query(query);
    res.json(rows);
  } catch (error) {
    console.error("Error querying BigQuery:", error);
    res.status(500).json({ error: "Failed to query BigQuery" });
  }
});

// Let Cloud Run set the port, fallback to 8080
const PORT = process.env.PORT || 8080;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
