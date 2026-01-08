import { Banner, Brand } from "../models/index.js";

export const homePageData = async (req, res) => {
  try {
    const banners = await Banner.findAll({
      where: { page: "home" },
      order: [["orderIndex", "ASC"]],
    });
    const brands = await Brand.findAll({ order: [["orderIndex", "ASC"]] });
    res.json({ banners, brands });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const aboutPageData = async (req, res) => {
  try {
    const banners = await Banner.findAll({
      where: { page: "about" },
      order: [["orderIndex", "ASC"]],
    });
    const brands = await Brand.findAll({ order: [["orderIndex", "ASC"]] });
    res.json({ banners, brands });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
