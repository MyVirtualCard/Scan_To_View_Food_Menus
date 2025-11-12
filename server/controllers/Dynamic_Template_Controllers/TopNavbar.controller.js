
import TopNavbarSettingModel from "../../models/Dynamic_Template_Models/TopNavbar.model.js";

// ✅ Create or Update Navbar
// export const saveOrUpdateNavbar = async (req, res) => {
//   try {
//     const { userId,shopId, navbarStyle } = req.body;
//     if (!shopId || !userId) return res.status(400).json({ success: false, message: "userId or shopId is required" });

//     let settings = await TopNavbarSettingModel.findOne({ shopId,userId });

//     if (settings) {
//       settings = await TopNavbarSettingModel.findOneAndUpdate(
//          { userId },
//         { shopId },
//         { navbarStyle },
//         { new: true }
//       );
//       return res.status(200).json({
//         success: true,
//         message: "Navbar updated successfully",
//         data: settings,
//       });
//     }

//     const newSettings = await TopNavbarSettingModel.create({ userId,shopId, navbarStyle });
//     res.status(201).json({
//       success: true,
//       message: "Navbar created successfully",
//       data: newSettings,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: "Server Error", error: error.message });
//   }
// };
// ✅ Create or Update Navbar Theme
export const saveOrUpdateNavbar = async (req, res) => {
  try {
    const { userId, shopId, navbarStyle } = req.body;

    if (!shopId || !userId)
      return res
        .status(400)
        .json({ success: false, message: "userId and shopId are required" });

    // 🔍 Check if settings already exist for this shop
    let settings = await TopNavbarSettingModel.findOne({ shopId, userId });

    if (settings) {
      // ✅ Update existing record properly
      settings.navbarStyle = navbarStyle;
      await settings.save();

      return res.status(200).json({
        success: true,
        message: "Navbar theme updated successfully",
        data: settings,
      });
    }

    // ✅ Create new record if not found
    const newSettings = await TopNavbarSettingModel.create({
      userId,
      shopId,
      navbarStyle,
    });

    return res.status(201).json({
      success: true,
      message: "Navbar theme created successfully",
      data: newSettings,
    });
  } catch (error) {
    console.error("Navbar theme save error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
// ✅ Get Navbar by Shop ID
export const getNavbarByShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const settings = await TopNavbarSettingModel.findOne({ shopId });
    if (!settings)
      return res.status(404).json({ success: false, message: "Navbar settings not found" });

    res.status(200).json({ success: true, navbarStyle: settings.navbarStyle });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ✅ Delete Navbar
export const deleteNavbar = async (req, res) => {
  try {
    const { shopId } = req.params;
    const deleted = await TopNavbarSettingModel.findOneAndDelete({ shopId });
    if (!deleted)
      return res.status(404).json({ success: false, message: "Navbar not found" });

    res.status(200).json({ success: true, message: "Navbar deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ✅ Get All Navbars (Admin use)
export const getAllNavbars = async (req, res) => {
  try {
    const navbars = await TopNavbarSettingModel.find().populate("shopId");
    res.status(200).json({ success: true, data: navbars });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};