import HomePage from "../../models/TemplateModels/Home.model.js";

/* 🧩 Initialize HomePage if none exists */
const getOrCreateHomePage = async () => {
  let page = await HomePage.findOne();
  if (!page) page = await HomePage.create({});
  return page;
};

export const getTopOffer = async (req, res) => {
  const page = await getOrCreateHomePage();
  res.json(page.topOffer);
};

export const updateTopOffer = async (req, res) => {
  try {
    const page = await getOrCreateHomePage();
    page.topOffer = { ...page.topOffer, ...req.body };
    await page.save();
    res.json(page.topOffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =============================
   🟢 MAIN NAVBAR CRUD
============================= */
export const getMainNavBar = async (req, res) => {
  const page = await getOrCreateHomePage();
  res.json(page.mainNavBar);
};

export const updateMainNavBar = async (req, res) => {
  try {
    const page = await getOrCreateHomePage();
    page.mainNavBar = { ...page.mainNavBar, ...req.body };
    await page.save();
    res.json(page.mainNavBar);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =============================
   🟢 HOME SECTIONS CRUD
============================= */

// Get all home sections
export const getHomeSections = async (req, res) => {
  const page = await getOrCreateHomePage();
  res.json(page.homeSections);
};

// Add new section
export const addHomeSection = async (req, res) => {
  try {
    const page = await getOrCreateHomePage();
    page.homeSections.push(req.body);
    await page.save();
    res.json(page.homeSections);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update a specific section by ID
export const updateHomeSection = async (req, res) => {
  try {
    const { id } = req.params;
    const page = await getOrCreateHomePage();
    const section = page.homeSections.id(id);
    if (!section) return res.status(404).json({ message: "Section not found" });
    Object.assign(section, req.body);
    await page.save();
    res.json(section);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a section
export const deleteHomeSection = async (req, res) => {
  try {
    const { id } = req.params;
    const page = await getOrCreateHomePage();
    page.homeSections = page.homeSections.filter((s) => s._id.toString() !== id);
    await page.save();
    res.json(page.homeSections);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
