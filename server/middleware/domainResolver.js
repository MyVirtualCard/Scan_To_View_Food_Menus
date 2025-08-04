// import CustomDomainModel from "../models/CustomDomain.model.js";

// export const domainResolver = async (req, res, next) => {
//   const host = req.headers.host?.split(':')[0]; // remove port if any

//   const customDomain = await CustomDomainModel.findOne({ customDomain: `http://${host}` });
  
//   if (customDomain?.status !== 'active') {
//     return res.status(404).json({ error: 'Domain not active' });
//   }

//   req.shopId = customDomain.shopId;
//   req.shopUsername = customDomain.shopUsername;

//   next();
// };


import CustomDomainModel from "../models/CustomDomain.model.js";
export default async function (req, res, next) {
  const host = req.hostname;
     const subdomain = host.split('.')[0];
  try {
    const mapped = await CustomDomainModel.findOne({ customDomain: host });
    if (mapped) {
      req.shopUsername = mapped.shopUsername;
    }
    next();
  } catch (err) {
    console.error("Domain check error", err);
    next();
  }
}
