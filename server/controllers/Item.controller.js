import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";
import cloudinary from "../config/cloudinary.js";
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
        ImageType,
      ImageAddress,
      IconLink,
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
          ImageType,
      ImageAddress,
      IconLink,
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
    const Category = await CategoryModel.findOne({
      shopUsername: shopUsername,
    });

    if (!Category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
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
    const Category = await CategoryModel.findOne({
      categoryName: categoryName,
    });
    if (!Category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    const Items = await ItemModel.find({ categoryName: categoryName });
    res.status(200).json({ success: true, data: Items });
  } catch (err) {
    console.error("Get Items ByCategory Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// GET /api/item/:id
// export const GetSpecificItemById = async (req, res) => {
//   const { categoryName, id } = req.params;

//   try {
//     const Category = await CategoryModel.findOne({
//       categoryName: categoryName,
//     });
//     if (!Category) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found!" });
//     }

//     const Item = await ItemModel.find({_id:id});
//     res.status(200).json({ success: true, data: Item });
//   } catch (err) {
//     console.error("Get Items ByCategory Error:", err.message);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };
export const GetSpecificItemById = async (req, res) => {
  const { categoryName, id } = req.params;


  try {
    // Check if category exists
    const category = await CategoryModel.findOne({ categoryName });
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    }

    // Validate if ID is a valid MongoDB ObjectId
    if (!id || id === "null") {
      return res.status(400).json({ success: false, message: "Invalid item ID!" });
    }

    // Use findById instead of find with _id
    const item = await ItemModel.findById({_id:id});
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found!" });
    }

    res.status(200).json({ success: true, data: item });
  } catch (err) {
    console.error("GetSpecificItemById Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// GET /api/item/:id
export const UpdateSpecificItemById = async (req, res) => {
  const { categoryName, id } = req.params;
   // Extract fields you want to allow to update (recommended)
    const {
      itemName,
      description,
      price,
      offerPrice,
      image,
          ImageType,
    ImageAddress,
    IconLink,
      showItem,
      outOfStock,
    } = req.body;
  try {
    const Category = await CategoryModel.findOne({ categoryName });
    if (!Category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }
    const selectedItem = await ItemModel.findOne({ _id: id });
    if (!selectedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found!" });
    }

    if (
      image?.public_id &&
      selectedItem?.image?.public_id &&
      image.public_id !== selectedItem.image.public_id
    ) {
      await cloudinary.uploader.destroy(selectedItem.image.public_id);
    };

 

    const updatedItem = await ItemModel.findByIdAndUpdate(
      id,
      {
        itemName,
        description,
        price,
        offerPrice,
        image,
        showItem,
        outOfStock,
        categoryName,
          ImageType,
        ImageAddress,
        IconLink,
      },
      { new: true } // return updated document
    );
    if (!updatedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found!" });
    }

    res
      .status(200)
      .json({ success: true, data: updatedItem, message: "Item Updated!" });
  } catch (err) {
     console.error("Update Item Error:", err); // log full error

  res.status(500).json({
    success: false,
    message: err?.message || "Internal Server Error",
    error: err, // optional: include full error in response (for dev only)
  });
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
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    };


    // Now try to delete the item from that category
    const deletedItem = await ItemModel.findOneAndDelete({
      _id: itemId,
      categoryName,
    });
        // ✅ Delete Cloudinary image if public_id exists
    if (deletedItem.image?.public_id) {
      await cloudinary.uploader.destroy(deletedItem.image.public_id);
    }
    if (!deletedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found in this category!" });
    }

    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
      data: deletedItem,
    });
  } catch (err) {
    console.error("Delete Item Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


//Get Single Product By Id

export const GetSpecificProductById=async(req,res)=>{
  const {id}=req.params;

    try {
    // Validate if ID is a valid MongoDB ObjectId

    if (!id || id === "null") {
      return res.status(400).json({ success: false, message: "Invalid Product Id!" });
    }

    // Use findById instead of find with _id
    const item = await ItemModel.findById(id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Product not found!" });
    }

    res.status(200).json({ success: true, data: item });
  } catch (err) {
    console.error("GetSpecificItemById Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}


//Specific Category Items Display
// export const GetSpecificCategoryProducts = async (req, res) => {
//   const { id } = req.params;

//   try {
//     if (!id || id === "null") {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid Product Id!",
//       });
//     }

//     // ✅ Get the clicked item first
//     const item = await ItemModel.findById(id);

//     if (!item) {
//       return res.status(404).json({
//         success: false,
//         message: "Product not found!",
//       });
//     }

//     // ✅ Normalize category name to avoid space/case issues
//     const categoryName = item.categoryName;

//     // ✅ Get all products from the same category (excluding the current product optionally)
//     const items = await ItemModel.find({
//       categoryName: { $regex: new RegExp(`^${categoryName}$`, "i") },
//     });

//     if (!items || items.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "Recommended products not found!",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: items,
//     });
//   } catch (err) {
//     console.error("GetSpecificCategoryProducts Error:", err.message);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// };
export const GetSpecificCategoryProducts = async (req, res) => {
  const { id } = req.params;

  try {
    if (!id || id === "null") {
      return res.status(400).json({ success: false, message: "Invalid Product ID!" });
    }

    // Get the current product
    const currentItem = await ItemModel.findById(id);
    if (!currentItem) {
      return res.status(404).json({ success: false, message: "Product not found!" });
    }

    // Find all items in the same category (excluding the current one)
    const relatedItems = await ItemModel.find({
      categoryName: currentItem.categoryName,
      _id: { $ne: id },
    });

    res.status(200).json({
      success: true,
      item: currentItem,
      relatedItems: relatedItems || [],
    });
  } catch (err) {
    console.error("GetSpecificCategoryProducts Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


