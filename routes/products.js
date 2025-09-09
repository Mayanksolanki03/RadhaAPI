const express = require("express");
const router = express.Router();

//now import your controllers here
//4th step
const {getAllProducts , getAllProductsTesting} = require("../controllers/products.js")


//2nd step.
router.route("/").get(getAllProducts);
router.route("/testing").get(getAllProductsTesting);

module.exports = router;