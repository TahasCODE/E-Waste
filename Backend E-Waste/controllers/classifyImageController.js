const axios = require('axios');

const classifyImage = async (req, res) => {
  const { imageUrl } = req.body;
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: 'GEMINI_API_KEY not configured in environment' });
  }

  if (!imageUrl) {
    return res.status(400).json({ error: 'imageUrl is required' });
  }

  try {
    // Fetch the image and convert it to base64
    const imageResponse = await fetch(imageUrl);
    const imageArrayBuffer = await imageResponse.arrayBuffer();
    const base64Image = Buffer.from(imageArrayBuffer).toString('base64');

    // Gemini API payload
    const payload = {
      contents: [
        {
          parts: [
            {
              text: "Classify this image as 'repairable' or 'recyclable'. Return only one word: 'repairable' or 'recyclable'."
            },
            {
              inline_data: {
                mime_type: 'image/jpeg',
                data: base64Image
              }
            }
          ]
        }
      ]
    };

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-pro-vision:generateContent?key=${GEMINI_API_KEY}`,
      payload,
      {
        headers: { 'Content-Type': 'application/json' }
      }
    );
    

    const classification = response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim().toLowerCase();
console.log(classification);

    if (classification === 'repairable' || classification === 'recyclable') {
      return res.json({ classification });
    } else {
      return res.json({ classification: 'unknown' });
    }

  } catch (error) {
    console.error('Image classification error:', error.message);
    return res.status(500).json({ error: 'Failed to classify image' });
  }
};

module.exports = { classifyImage };
