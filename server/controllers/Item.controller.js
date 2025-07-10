import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";

//Create Category

export const CreateItem = async (req, res) => {
  try {
    const {
      categoryName,
      itemName,
      description,
      price,
      offerPrice,
      showItem,
      shopUsername,
      outOfStock,
      image,
    } = req.body || {};
    const userId = req.user.id;

    // Validation
    if (!categoryName || !itemName || !description || !price || !shopUsername) {
      return res.status(400).json({
        success: false,
        message: "All fields including shopUsername are mandatory!",
      });
    }

    // Check if shop exists for the user and username
    const ExistCategory = await CategoryModel.findOne({ userId, shopUsername });
    if (!ExistCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found!",
      });
    }

    const checkItemNameExist = await ItemModel.find({ itemName: itemName });
    if (checkItemNameExist.length > 0) {
      return res.status(404).json({
        success: false,
        message: "Item Already Exist!",
      });
    }

    // Create category
    const category = await ItemModel.create({
      userId,
      shopId: ExistCategory._id,
      shopUsername: ExistCategory.shopUsername,
      categoryName,
      itemName,
      description,
      price,
      offerPrice,
      showItem,

      outOfStock,
      image,
    });

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      category,
    });
  } catch (err) {
    console.error("CreateItem Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Server Error while creating Item",
    });
  }
};


// /Fetch Shop All Items

// GET /api/item/:shopUsername
export const GetItemByShop = async (req, res) => {
  const { shopUsername } = req.params;

  try {
    const Category = await CategoryModel.findOne({ shopUsername:shopUsername });
    

    if (!Category) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    }

    const Items = await ItemModel.find({ shopId: Category._id });

    res.status(200).json({ success: true, data: Items });
  } catch (err) {
    console.error("Get Items ByShop Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};



//Get Items based upon Selected CategoryName

// GET /api/item/:shopUsername
export const GetItemByCategoryName = async (req, res) => {
  const { categoryName } = req.params;

  try {
    const Category = await CategoryModel.findOne({ categoryName:categoryName });
    if (!Category) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    };
    
    const Items = await ItemModel.find({ categoryName:categoryName });
    res.status(200).json({ success: true, data: Items });
  } catch (err) {
    console.error("Get Items ByCategory Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// GET /api/item/:id
export const GetSpecificItemById = async (req, res) => {
  const { categoryName,id} = req.params;

  try {
    const Category = await CategoryModel.findOne({ categoryName:categoryName });
    if (!Category) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    };
    
    const Item = await ItemModel.find({ _id:id });
    res.status(200).json({ success: true, data: Item });
  } catch (err) {
    console.error("Get Items ByCategory Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};



//Delete Item
// DELETE route for category-specific item
// DELETE: /api/item/:categoryName/:itemId
export const DeleteItemByCategoryName = async (req, res) => {
  const { categoryName, itemId } = req.params;

  try {
    // First check if the category exists
    const category = await CategoryModel.findOne({ categoryName });
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found!' });
    }

    // Now try to delete the item from that category
    const deletedItem = await ItemModel.findOneAndDelete({ _id: itemId, categoryName });
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Item not found in this category!' });
    }

    res.status(200).json({ success: true, message: 'Item deleted successfully', data: deletedItem });
  } catch (err) {
    console.error('Delete Item Error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};
