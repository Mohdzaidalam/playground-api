const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");

const {
  createPlayground,
  getPlaygrounds,
  getPlaygroundById,
  updatePlayground,
  deletePlayground,
} = require("../controller/playgroundController");

router.post(
  "/",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "images", maxCount: 10 },
  ]),
  createPlayground
);

router.get("/", getPlaygrounds);
router.get("/:id", getPlaygroundById);

router.put(
  "/:id",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "images", maxCount: 10 },
  ]),
  updatePlayground
);

router.delete("/:id", deletePlayground);

module.exports = router;
