import CustomDomainModel from "../models/CustomDomain.model.js";
import ShopModel from "../models/Shop.model.js";
import axios from "axios";
import { exec } from "child_process";

const PDNS_API_KEY = process.env.PDNS_API_KEY;
const PDNS_URL = "http://127.0.0.1:8081/api/v1/servers/localhost/zones";
const VPS_IP = process.env.VPS_IP || "185.199.53.125";
const NS1 = "ns1.onlineshop4u.in.";
const NS2 = "ns2.onlineshop4u.in.";

// Helper to run shell commands safely
const runCommand = (cmd) =>
  new Promise((resolve, reject) => {
    exec(cmd, (err, stdout, stderr) => {
      if (err) return reject(stderr || err.message);
      resolve(stdout);
    });
  });

// ADD DOMAIN
export const addCustomDomain = async (req, res) => {
  try {
    const { shopId, customDomain, shopUsername } = req.body;
    if (!shopId || !customDomain || !shopUsername) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // 1️⃣ Validate shop exists
    const shop = await ShopModel.findById(shopId);
    if (!shop) return res.status(404).json({ message: "Shop not found" });

    // 2️⃣ Check domain availability
    const exists = await CustomDomainModel.findOne({ customDomain });
    if (exists) return res.status(400).json({ message: "Domain already in use" });

    // 3️⃣ Save domain to DB (pending status)
    const domainData = await CustomDomainModel.create({
      shopId,
      shopUsername,
      customDomain,
      sslStatus: "pending",
    });

    // 4️⃣ Create DNS zone in PowerDNS
    await axios.post(
      PDNS_URL,
      {
        name: `${customDomain}.`,
        kind: "Master",
        nameservers: [NS1, NS2],
        records: [
          { name: `${customDomain}.`, type: "A", ttl: 3600, content: VPS_IP },
          { name: `www.${customDomain}.`, type: "A", ttl: 3600, content: VPS_IP },
        ],
      },
      { headers: { "X-API-Key": PDNS_API_KEY } }
    );

    // 5️⃣ Issue SSL certificate with acme.sh
    try {
      await runCommand(
        `acme.sh --issue --standalone -d ${customDomain} -d www.${customDomain} --force`
      );

      // 6️⃣ Install SSL cert
      await runCommand(
        `acme.sh --install-cert -d ${customDomain} \
         --key-file /etc/ssl/${customDomain}.key \
         --fullchain-file /etc/ssl/${customDomain}.crt \
         --reloadcmd "systemctl reload nginx"`
      );

      await CustomDomainModel.findByIdAndUpdate(domainData._id, { sslStatus: "active" });
    } catch (sslErr) {
      console.error("SSL Error:", sslErr);
      await CustomDomainModel.findByIdAndUpdate(domainData._id, { sslStatus: "failed" });
    }

    res.json({ message: "Domain setup initiated", data: domainData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// REMOVE DOMAIN
export const removeCustomDomain = async (req, res) => {
  try {
    const { domainId } = req.params;
    const domain = await CustomDomainModel.findById(domainId);
    if (!domain) return res.status(404).json({ message: "Domain not found" });

    // Delete from PowerDNS
    await axios.delete(`${PDNS_URL}/${domain.customDomain}.`, {
      headers: { "X-API-Key": PDNS_API_KEY },
    });

    // Remove from DB
    await domain.deleteOne();

    res.json({ message: "Domain removed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
