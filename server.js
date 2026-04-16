const express = require("express");
const mongoose = require("mongoose");

const app = express();

// MongoDB Atlas Connection
mongoose.connect("mongodb+srv://bhiwankarshruti9_db_user:1192006@cluster0.f9vzsv5.mongodb.net/studentDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Route
app.get("/", (req, res) => {
  res.send("MongoDB Connected Successfully!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});