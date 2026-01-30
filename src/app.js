require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());


app.use("/uploads", express.static("uploads"));


app.get("/", (req, res) => {
  res.send("API RUNNING");
});

const authRoutes = require("./routes/auth.routes");
const movieRoutes = require("./routes/movie.routes");
const uploadRoutes = require("./routes/upload.routes");


app.use(authRoutes);
app.use(movieRoutes);
app.use(uploadRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
