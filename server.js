
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb+srv://muhammadsufiyanali34_db_user:Sufiyanali123@cluster0.7ev2jfb.mongodb.net/myDatabase?appName=Cluster0")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("Error:", err));

app.get("/", (req, res) => {
  res.send("Server chal raha hai!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});