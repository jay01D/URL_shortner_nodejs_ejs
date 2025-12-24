const express = require("express");
const mongoDB = require("./connection");
const urlRoute = require("./routes/url");
const path = require("path");

//DB Connection
mongoDB("mongodb://127.0.0.1:27017/url_shortner_prac").then(() => {
  console.log("Connected to DB");
});

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Middleware
app.use(express.json());
app.use(express.urlencoded());

//Route
// app.use("/api/url", urlRoute);

app.use("/", urlRoute);

app.listen(8001, () => {
  console.log("Server started on port 8001");
});
