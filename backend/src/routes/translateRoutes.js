const express = require("express");
const deepl = require("deepl-node");

const router = express.Router();

const translator = new deepl.Translator(
  process.env.DEEPL_API_KEY
);

router.post("/", async (req, res) => {
  try {
    const {
      text,
      sourceLanguage,
      targetLanguage
    } = req.body;

    if (!text || !targetLanguage) {
      return res.status(400).json({
        success: false,
        message: "Text and target language are required"
      });
    }

    const result = await translator.translateText(
      text,
      sourceLanguage || null,
      targetLanguage
    );

    res.status(200).json({
      success: true,
      translatedText: result.text
    });

  } catch (error) {
    console.error("Translation Error:", error);

    res.status(500).json({
      success: false,
      message: "Translation failed",
      error: error.message
    });
  }
});

module.exports = router;