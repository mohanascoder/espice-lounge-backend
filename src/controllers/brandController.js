import Brand from "../models/Brand.js";

// List all brands
export const listBrands = async (req, res) => {
  try {
    const brands = await Brand.findAll({ order: [["orderIndex", "DESC"]] });
    res.json(brands);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Read single banner
export const getBrand = async (req, res) => {
  try {
    const brand = await Brand.findByPk(req.params.id);
    if (!brand) return res.status(404).json({ message: "Brand not found" });
    res.json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create banner
export const createBanner = async (req, res) => {
  try {
    const { title, imageUrl, description, page } = req.body;
    const count = await Brand.count();
    const brand = await Brand.create({ title, imageUrl, description, page, orderIndex: count });
    res.status(201).json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update banner
export const updateBrand = async (req, res) => {
  try {
    const brand = await Brand.findByPk(req.params.id);
    if (!brand) return res.status(404).json({ message: "Brand not found" });

    const { title, imageUrl, description, page, isActive } = req.body;
    await brand.update({ title, imageUrl, description, page, isActive });
    res.json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete banner
export const deleteBrand = async (req, res) => {
  try {
    const brand = await Brand.findByPk(req.params.id);
    if (!brand) return res.status(404).json({ message: "Brand not found" });

    await brand.destroy();
    res.json({ message: "Brand deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reorder brands
export const reorderBrands = async (req, res) => {
  try {
    const { order } = req.body;
    /**
     * Expected format:
     * order = [
     *   { id: "uuid1", orderIndex: 0 },
     *   { id: "uuid2", orderIndex: 1 },
     * ]
     */
    if (!Array.isArray(order)) return res.status(400).json({ message: "Invalid order format" });

    const updates = order.map(({ id, orderIndex }) =>
      Banner.update({ orderIndex }, { where: { id } })
    );
    await Promise.all(updates);

    res.json({ message: "Brands reordered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
