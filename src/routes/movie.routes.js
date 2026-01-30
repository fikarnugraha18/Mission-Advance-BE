const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movie.controller");
const authMiddleware = require("../middlewares/auth.middleware");


router.get("/movies", authMiddleware, movieController.getMovies);

module.exports = router;
