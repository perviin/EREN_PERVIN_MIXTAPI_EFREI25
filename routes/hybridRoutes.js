const router = require("express").Router();
const ctrl = require("../controllers/hybridController");

router.get("/:id", ctrl.getUserFull);

module.exports = router;
