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
//     let shopUsername = req.params.shopUsername || null;
//     const host = req.headers.host?.toLowerCase().split(":")[0]; // host without port

//     console.log(host);

//     // 1️⃣ Match custom domain
//     if (!shopUsername) {
//       const customDomain = await CustomDomainModel.findOne({
//         customDomain: host,
//         status: "active",
//       });
//       if (customDomain) {
//         shopUsername = customDomain.shopUsername;
//         const getSpecificData = await Template_Model.findOne({
//           customDomain: shopUsername,
//         });
//         if (!getSpecificData || getSpecificData.length === 0) {
//           // No data found - return 200 with empty array and message
//           return res
//             .status(200)
//             .json({ message: "0 - Template selected!", data: [] });
//         }

//         return res.status(200).json({
//           message: "Template data fetched successfully!",
//           length: getSpecificData.length,
//           data: getSpecificData,
//         });
//       }
//     } else {
//       const getSpecificData = await Template_Model.findOne({shopUsername});
//       if (!getSpecificData || getSpecificData.length === 0) {
//         // No data found - return 200 with empty array and message
//         return res
//           .status(200)
//           .json({ message: "0 - Template selected!", data: [] });
//       }

//       return res.status(200).json({
//         message: "Template data fetched successfully!",
//         length: getSpecificData.length,
//         data: getSpecificData,
//       });
//     }

//     // // 2️⃣ Match subdomain
//     // if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//     //   const subdomain = host.replace(".onlineshop4u.in", "");
//     //   if (subdomain && subdomain !== "www") {
//     //     shopUsername = subdomain;
//     //   }
//     // }

//     // // 3️⃣ No shop found
//     // if (!shopUsername) {
//     //   return res.status(404).json({ success: false, message: "Shop not found" });
//     // }

//     // 4️⃣ Fetch shop
//     // const getSpecificData = await Template_Model.findOne({ customDomain:shopUsername});
//   } catch (error) {
//     console.error("Error fetching template data:", error);
//     return res
//       .status(500)
//       .json({ message: "Internal Server Error", error: error.message });
//   }
// };

// //Read or get Specific User all Data  :
// export const getSpecificTemplateData = async (req, res) => {
//   try {
//     let shopUsername = req.params.shopUsername || null;
//     const host = req.headers.host?.toLowerCase().split(":")[0]; // no port

//     console.log("Incoming Host:", host);
//     console.log("Path Param Username:", shopUsername);

//     // 1️⃣ Custom domain check if shopUsername is not given
//     if (!shopUsername) {
//       const customDomain = await CustomDomainModel.findOne({
//         customDomain: host,
//         status: "active",
//       });

//       if (customDomain) {
//         shopUsername = customDomain.shopUsername;
//       }
//     }

//     // 2️⃣ Subdomain check
//     if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//       const subdomain = host.replace(".onlineshop4u.in", "");
//       if (subdomain && subdomain !== "www") {
//         shopUsername = subdomain;
//       }
//     }

//     // 3️⃣ No shop found
//     if (!shopUsername) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found for host/path",
//       });
//     }

//     // 4️⃣ Fetch template data for shopUsername
//     const getSpecificData = await Template_Model.findOne({ shopUsername });

//     if (!getSpecificData) {
//       return res.status(200).json({
//         message: "0 - Template selected!",
//         data: [],
//       });
//     }

//     return res.status(200).json({
//       message: "Template data fetched successfully!",
//       // data: getSpecificData,
//         data: {
//     shopUsername: getSpecificData.shopUsername,
//     SelectedTemplate: getSpecificData.SelectedTemplate
//   }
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
    let shopUsername = req.params.shopUsername || null;
    const host = req.headers.host?.toLowerCase().split(":")[0]; // strip port if present

    console.log("Incoming Host:", host);
    console.log("Path Param Username:", shopUsername);

    // 1️⃣ Priority: custom domain check
    const customDomainDoc = await CustomDomainModel.findOne({
      customDomain: host,
      status: "active"
    });

    if (customDomainDoc) {
      shopUsername = customDomainDoc.shopUsername;
      console.log(`✅ Found shop by custom domain: ${shopUsername}`);
    }

    // 2️⃣ If still no shopUsername → check if host is subdomain of onlineshop4u.in
    if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
      const subdomain = host.replace(".onlineshop4u.in", "");
      if (subdomain && subdomain !== "www") {
        shopUsername = subdomain;
        console.log(`✅ Found shop by subdomain: ${shopUsername}`);
      }
    }

    // 3️⃣ If still not found → fallback to path param
    if (!shopUsername) {
      shopUsername = req.params.shopUsername || null;
    }

    // 4️⃣ No match → return empty but no 404
    if (!shopUsername) {
      return res.status(200).json({
        message: "No shop found for this request",
        data: null
      });
    }

    // 5️⃣ Fetch template data
    const templateData = await Template_Model.findOne({ shopUsername });

    if (!templateData) {
      return res.status(200).json({
        message: "0 - Template selected!",
        data: null
      });
    }

    return res.status(200).json({
      message: "Template data fetched successfully!",
      data: {
        shopUsername: templateData.shopUsername,
        SelectedTemplate: templateData.SelectedTemplate
      }
    });

  } catch (error) {
    console.error("Error fetching template data:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message
    });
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
