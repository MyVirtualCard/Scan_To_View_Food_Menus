import CustomDomainModel from "../models/CustomDomain.model.js";
import Template_Model from "../models/Template.model.js";
//Post basic detail data to database:

export const postTemplateData = async (req, res) => {
  const userId = req.user.id;
  
  try {
    if (req.body.currentTemplate === null) {
      return res
        .status(401)
        .json({ success: false, message: "Select Your Menu Template!" });
    }

    let checkVardActive = await Template_Model.find({
      shopUsername: req.params.shopUsername,
    });

    if (checkVardActive.length > 0) {
      return res
        .status(401)
        .json({ success: false, message: "Template already Selected!" });
    } else {
      let data = {
        userId,
        shopUsername: req.body.shopUsername,
        SelectedTemplate: req.body.SelectedTemplate,
      };

      const result = await Template_Model.create(data);

      return res
        .status(201)
        .json({ success: true, message: "Menu Selected!", data: result });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//Read or get all user basicDetail data  from database:

export const getTemplateData = async (req, res) => {
  try {
    let datas = await Template_Model.find({});
    if (!datas) {
      res.status(400).json({ message: "Data not found!" });
    } else {
      res.status(201).json({
        message: "Data Fetched!",
        length: datas.length,
        data: datas,
      });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//   // //Read or get Specific User all Data  :
export const getSpecificUserAllData = async (req, res) => {
  try {
    const shopUsername = req.params.shopUsername.toLowerCase();

    const getSpecificData = await Template_Model.find({ shopUsername });

    if (!getSpecificData || getSpecificData.length === 0) {
      // No data found - return 200 with empty array and message
      return res
        .status(200)
        .json({ message: "0 - Template selected!", data: [] });
    }

    // Data found - return 200 OK with data and count
    return res.status(200).json({
      message: "Template data fetched successfully!",
      length: getSpecificData.length,
      data: getSpecificData,
    });
  } catch (error) {
    console.error("Error fetching template data:", error);
    return res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

// export const getSpecificTemplateData = async (req, res) => {
//   try {
//     let { shopUsername, hostname } = req.params;

//     // 🟢 If hostname param present → treat it as custom domain
//     if (hostname) {
//       const customDomainDoc = await CustomDomainModel.findOne({
//         customDomain: hostname,
//         status: "active",
//       });

//       if (!customDomainDoc) {
//         return res.status(200).json({
//           message: "No active custom domain found",
//           data: null,
//         });
//       }

//       const templateData = await Template_Model.findOne({
//         customDomain: hostname,
//       });

//       if (!templateData) {
//         return res.status(200).json({
//           message: "0 - Template selected!",
//           data: null,
//         });
//       }

//       return res.status(200).json({
//         message: "Template data fetched successfully!",
//         data: {
//           shopUsername: templateData.shopUsername,
//           SelectedTemplate: templateData.SelectedTemplate,
//         },
//       });
//     }

//     // 🟢 Else → shopUsername param route
//     if (shopUsername) {
//       const templateData = await Template_Model.findOne({ shopUsername });

//       if (!templateData) {
//         return res.status(200).json({
//           message: "0 - Template selected!",
//           data: null,
//         });
//       }

//       return res.status(200).json({
//         message: "Template data fetched successfully!",
//         data: {
//           shopUsername: templateData.shopUsername,
//           SelectedTemplate: templateData.SelectedTemplate,
//         },
//       });
//     }

//     // 🛑 If neither param exists
//     return res.status(400).json({
//       message: "No hostname or shopUsername provided",
//       data: null,
//     });

//   } catch (error) {
//     console.error("Error fetching template data:", error);
//     return res.status(500).json({
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };
export const getSpecificTemplateData = async (req, res) => {
  try {
    let { shopUsername, hostname } = req.params;

    // Custom domain route
    if (hostname) {
      const customDomainDoc = await CustomDomainModel.findOne({
        customDomain: hostname,
        status: "active",
      });

      if (!customDomainDoc) {
        return res.status(200).json({ message: "No active custom domain found", data: null });
      }

      // Fetch template via shopUsername linked to custom domain
      const templateData = await Template_Model.findOne({ shopUsername: customDomainDoc.shopUsername });

      if (!templateData) {
        return res.status(200).json({ message: "No template selected yet!", data: null });
      }

      return res.status(200).json({
        message: "Template data fetched successfully!",
        data: {
          shopUsername: templateData.shopUsername,
          SelectedTemplate: templateData.SelectedTemplate,
        },
      });
    }

    // ShopUsername route
    if (shopUsername) {
      const templateData = await Template_Model.findOne({ shopUsername });

      if (!templateData) {
        return res.status(200).json({ message: "No template selected yet!", data: null });
      }

      return res.status(200).json({
        message: "Template data fetched successfully!",
        data: {
          shopUsername: templateData.shopUsername,
          SelectedTemplate: templateData.SelectedTemplate,
        },
      });
    }

    // Neither provided
    return res.status(400).json({ message: "No hostname or shopUsername provided", data: null });

  } catch (error) {
    console.error("Error fetching template data:", error);
    return res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};


export const getSpecificUserNameData = async (req, res) => {
  try {
    let { id } = req.params;
    let getSpecificData = await Template_Model.find({ userId: req.user.id });

    if (!getSpecificData) {
      res.status(400).json({ message: "Data Not Found!" });
    } else {
      res.status(201).json({ message: "Current Card!", data: getSpecificData });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
//Update Specific document user data:

export const updateSpecificUserData = async (req, res) => {
  try {
    let data = req.body;
    let updateSpecificData = await Template_Model.findOneAndUpdate(
      { shopUsername: req.params.shopUsername },
      data
    );

    if (!updateSpecificData) {
      let data = {
        userId: req.user.id,
        shopUsername: req.body.shopUsername,
        SelectedTemplate: req.body.SelectedTemplate,
      };

      const result = await Template_Model.create(data);

      return res.status(201).json({ message: "Card Selected!", data: result });
    } else {
      res
        .status(201)
        .json({ message: "Menu Card Updated!", data: updateSpecificData });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
//Update Specific document width id:

export const updateSpecificUserData_id = async (req, res) => {
  try {
    let { id } = req.params;
    let data = req.body;
    let updateSpecificData = await Template_Model.findByIdAndUpdate(id, data);

    if (!updateSpecificData) {
      res.status(400).json({ message: "Data Not Found!" });
    } else {
      res
        .status(201)
        .json({ message: "Card Selection Updated!", data: updateSpecificData });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//Delete Specific User Bssic detail All data deleted By using user Id:
export const deleteSpecificUserAllData = async (req, res) => {
  try {
    let deleteSpecificData = await Template_Model.deleteMany({
      URL_Alies: req.params.URL_Alies,
    });

    if (!deleteSpecificData) {
      res.status(400).json({ message: "Data Not Found" });
    } else {
      res.status(201).json({
        message: "All Card Selection Removed!",
        length: deleteSpecificData.length,
        data: deleteSpecificData,
      });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//Delete Spcific user  Document in Basic Detail:

export const deleteSpecificUserData = async (req, res) => {
  try {
    let { id } = req.params;

    let deleteSpecificData = await Template_Model.findByIdAndDelete(id);

    if (!deleteSpecificData) {
      res.status(400).json({ message: "Data Not Found!" });
    } else {
      res.status(201).json({
        message: "Current Card Selection Removed !",
        data: deleteSpecificData,
      });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
