import fs from "fs";
import path from "path";
import { Banner } from "../models/index.js";

// List all banners
export const listBanners = async (req, res) => {
  try {
    const banners = await Banner.findAll({ order: [["orderIndex", "ASC"]] });
    res.json(banners);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Read single banner
export const getBanner = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner not found" });
    res.json(banner);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create banner
export const createBanner = async (req, res) => {
  try {
    const { title, description, page } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const count = await Banner.count();

    const banner = await Banner.create({
      title,
      description,
      page,
      imageUrl,
      orderIndex: count,
    });

    res.status(201).json(banner);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update banner
export const updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner not found" });

    const { title, description, isActive, page } = req.body;
    if (req.file) {
      // delete the old image file from the server here
      const oldImagePath = path.join("./src/public", banner.imageUrl);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
    const imageUrl = req.file
      ? `/uploads/${req.file.filename}`
      : banner.imageUrl;

    await banner.update({ title, description, imageUrl, isActive, page });
    res.json({ message: "Banner updated successfully", banner });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete banner
export const deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner not found" });

    // delete the image file from the server here
    const imagePath = path.join("./src/public", banner.imageUrl);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
    await banner.destroy();
    res.json({ message: "Banner deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reorder banners
export const reorderBanners = async (req, res) => {
  try {
    const { order } = req.body;
    /**
     * Expected format:
     * order = [
     *   { id: "uuid1", orderIndex: 0 },
     *   { id: "uuid2", orderIndex: 1 },
     * ]
     */
    if (!Array.isArray(order))
      return res.status(400).json({ message: "Invalid order format" });

    const updates = order.map(({ id, orderIndex }) =>
      Banner.update({ orderIndex }, { where: { id } })
    );
    await Promise.all(updates);

    res.json({ message: "Banners reordered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
