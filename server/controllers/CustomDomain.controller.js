
import CustomDomainModel from "../models/CustomDomain.model.js";
import ShopModel from "../models/Shop.model.js";
import axios from "axios";
import { exec } from "child_process";

const PDNS_API_KEY = process.env.PDNS_API_KEY;
const PDNS_URL = "http://127.0.0.1:8081/api/v1/servers/localhost/zones";
const VPS_IP = "185.199.53.125"; // Your server IP
const NS1 = "ns1.onlineshop4u.in.";
const NS2 = "ns2.onlineshop4u.in.";

// ADD DOMAIN
export const addCustomDomain = async (req, res) => {
    try {
        const { shopId, customDomain,shopUsername } = req.body;

        // Check shop exists
        const shop = await ShopModel.findById(shopId);
        if (!shop) return res.status(404).json({ message: "Shop not found" });

        // Check domain not already in use
        const exists = await CustomDomainModel.findOne({ customDomain });
        if (exists) return res.status(400).json({ message: "Domain already in use" });

        // Save domain to DB
        const domainData = await CustomDomainModel.create({
            shopId,
            customDomain,
            shopUsername
        });

        // 1️⃣ Create DNS zone in PowerDNS
        await axios.post(PDNS_URL, {
            name: `${customDomain}.`,
            kind: "Master",
            nameservers: [NS1, NS2],
            records: [
                {
                    name: `${customDomain}.`,
                    type: "A",
                    ttl: 3600,
                    content: VPS_IP
                },
                {
                    name: `www.${customDomain}.`,
                    type: "A",
                    ttl: 3600,
                    content: VPS_IP
                }
            ]
        }, {
            headers: { "X-API-Key": PDNS_API_KEY }
        });

        // 2️⃣ Issue SSL with acme.sh
        exec(`acme.sh --issue --standalone -d ${customDomain} -d www.${customDomain} --force`, (err, stdout, stderr) => {
            if (err) {
                console.error(stderr);
                return CustomDomainModel.findByIdAndUpdate(domainData._id, { sslStatus: "failed" });
            }

            // Install SSL cert
            exec(`acme.sh --install-cert -d ${customDomain} \
                --key-file /etc/ssl/${customDomain}.key \
                --fullchain-file /etc/ssl/${customDomain}.crt \
                --reloadcmd "systemctl reload nginx"`, () => {
                CustomDomainModel.findByIdAndUpdate(domainData._id, { sslStatus: "active" }).exec();
            });
        });

        res.json({ message: "Domain added. DNS + SSL setup in progress", data: domainData });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// REMOVE DOMAIN
export const removeCustomDomain = async (req, res) => {
    try {
        const { domainId } = req.params;
        const domain = await CustomDomainModel.findById(domainId);
        if (!domain) return res.status(404).json({ message: "Domain not found" });

        // Remove from PowerDNS
        await axios.delete(`${PDNS_URL}/${domain.customDomain}.`, {
            headers: { "X-API-Key": PDNS_API_KEY }
        });

        // Remove from DB
        await domain.deleteOne();

        res.json({ message: "Domain removed successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
