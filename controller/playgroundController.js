const Playground = require("../models/Playground");

const parseBoolean = (value) => {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.toLowerCase() === "true";
  return false;
};

const createPlayground = async (req, res) => {
  try {
    console.log("📦 Request body:", req.body);
    console.log("🖼️ Uploaded files:", req.files);

    const {
      playgroundName,
      email,
      phone,
      description,
      openingAndClosingHours,
      location,
    } = req.body;

    if (!playgroundName || !email || !phone || !description || !openingAndClosingHours || !location) {
      return res.status(400).json({ success: false, message: "Please provide all required fields" });
    }

    const existingPlayground = await Playground.findOne({ email });
    if (existingPlayground) {
      return res.status(400).json({
        success: false,
        message: "Playground with this email already exists",
      });
    }

    const mainImage = req.files?.mainImage ? req.files.mainImage[0].path.replace(/\\/g, "/") : null;
    const images = req.files?.images
      ? req.files.images.map((file) => file.path.replace(/\\/g, "/"))
      : [];

    const playground = await Playground.create({
      playgroundName,
      email,
      phone,
      description,
      openingAndClosingHours,
      location,
      facilities: {
        parking: parseBoolean(req.body.parking),
        waitingArea: parseBoolean(req.body.waitingArea),
        toilet: parseBoolean(req.body.toilet),
        drinks: parseBoolean(req.body.drinks),
      },
      mainImage,
      images,
    });

    res.status(201).json({
      success: true,
      data: playground,
    });
  } catch (err) {
    console.error("❌ Create playground error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createPlayground,
  getPlaygrounds: async (req, res) => {
    try {
      const playgrounds = await Playground.find();
      res.json({ success: true, data: playgrounds });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
  getPlaygroundById: async (req, res) => {
    try {
      const playground = await Playground.findById(req.params.id);
      if (!playground)
        return res.status(404).json({ success: false, message: "Playground not found" });
      res.json({ success: true, data: playground });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
  updatePlayground: async (req, res) => {
    try {
      const playground = await Playground.findById(req.params.id);
      if (!playground)
        return res.status(404).json({ success: false, message: "Playground not found" });

      Object.assign(playground, req.body);

      if (req.files?.mainImage) {
        playground.mainImage = req.files.mainImage[0].path.replace(/\\/g, "/");
      }
      if (req.files?.images) {
        playground.images = req.files.images.map((file) => file.path.replace(/\\/g, "/"));
      }

      const updated = await playground.save();
      res.json({ success: true, data: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
  deletePlayground: async (req, res) => {
    try {
      const playground = await Playground.findById(req.params.id);
      if (!playground)
        return res.status(404).json({ success: false, message: "Playground not found" });
      await playground.deleteOne();
      res.json({ success: true, message: "Playground removed" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};
