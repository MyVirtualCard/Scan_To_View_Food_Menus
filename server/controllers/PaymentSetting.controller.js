import PaymentSettings from "../models/PaymentSetting.model.js";

export const savePaymentSettings = async (req, res) => {
  try {
    const { shopId, mode, gateway, apiKey, secretKey } = req.body;

    if (!shopId || !gateway || !apiKey || !secretKey) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    let settings = await PaymentSettings.findOne({ shopId });

    if (!settings) {
      settings = new PaymentSettings({ shopId, gateway });
    }

    settings.mode = mode;
    settings.gateway = gateway;

    if (mode === "test") {
      settings.testCredentials = { apiKey, secretKey };
    } else {
      settings.liveCredentials = { apiKey, secretKey };
    }

    await settings.save();

    res.json({ success: true, message: "Payment settings saved", settings });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", err });
  }
};

export const getPaymentSettings = async (req, res) => {
  try {
    const { shopId } = req.params;
    const settings = await PaymentSettings.findOne({ shopId });

    if (!settings) {
      return res.json({ success: true, settings: null });
    }

    res.json({
      success: true,
      settings: {
        gateway: settings.gateway,
        mode: settings.mode,
        apiKey:
          settings.mode === "test"
            ? settings.testCredentials.apiKey
            : settings.liveCredentials.apiKey,
        secretKey: "••••••••", // mask secret
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", err });
  }
};
