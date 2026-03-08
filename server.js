const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { analyzeCode } = require('./bedrockClient');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/review', async (req, res) => {
  const { code, language } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'Code is required' });
  }

  try {
    const rawResponse = await analyzeCode(code, language);

    // Sometimes LLMs wrap JSON in markdown block: ```json ... ```
    let jsonString = rawResponse;
    const jsonMatch = rawResponse.match(/\s*```(?:json)?\s*([\s\S]*?)\s*```\s*/);
    if (jsonMatch && jsonMatch[1]) {
      jsonString = jsonMatch[1];
    }

    try {
      const parsedReview = JSON.parse(jsonString);
      res.json({ review: parsedReview });
    } catch (parseError) {
      console.error('Error parsing JSON from Bedrock:', parseError, rawResponse);
      res.status(500).json({ error: 'Failed to parse structured feedback from AI. Please try again.' });
    }
  } catch (error) {
    console.error('Error reviewing code:', error);
    res.status(500).json({ error: 'Failed to review code. Please try again later.' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Inspectra AI Backend running on port ${PORT}`);
});
