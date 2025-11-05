const router = require("express").Router();
const ctrl = require("../controllers/profileController");

router.get("/:userId", ctrl.getProfile);
router.post("/", ctrl.createProfile);
router.put("/:userId", ctrl.updateProfile);
router.delete("/:userId", ctrl.deleteProfile);

module.exports = router;
