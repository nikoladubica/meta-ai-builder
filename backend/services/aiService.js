const OpenAI = require('openai');
const Anthropic = require('@anthropic-ai/sdk');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { decrypt } = require('../utils/encryption');

const generateWithOpenAI = async (config, prompt) => {
  const openai = new OpenAI({ apiKey: decrypt(config.api_key_encrypted) });
  const response = await openai.chat.completions.create({
    model: config.model,
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });
  return JSON.parse(response.choices[0].message.content);
};

const generateWithAnthropic = async (config, prompt) => {
  const anthropic = new Anthropic({ apiKey: decrypt(config.api_key_encrypted) });
  const response = await anthropic.messages.create({
    model: config.model,
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
    system: "You are an SEO expert. Respond only with JSON."
  });
  // Anthropic doesn't support JSON mode directly in some models, so we might need to parse it more carefully
  return JSON.parse(response.content[0].text);
};

const generateWithGoogle = async (config, prompt) => {
  const genAI = new GoogleGenerativeAI(decrypt(config.api_key_encrypted));
  const model = genAI.getGenerativeModel({ model: config.model });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  let text = response.text();
  // Strip markdown code blocks if necessary
  text = text.replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(text);
};

const generateContent = async (provider, config, pageDescription) => {
  const prompt = `Based on the following page description, generate:
- SEO meta title (max 60 characters)
- SEO meta description (max 160 characters)
- H1 title
- Markdown formatted text section

Return valid JSON with the following structure:
{
  "meta_title": "string",
  "meta_description": "string",
  "h1": "string",
  "body_md": "string"
}

Page description: ${pageDescription}`;

  switch (provider) {
    case 'openai':
      return await generateWithOpenAI(config, prompt);
    case 'anthropic':
      return await generateWithAnthropic(config, prompt);
    case 'google':
      return await generateWithGoogle(config, prompt);
    default:
      throw new Error(`Unsupported provider: ${provider}`);
  }
};

module.exports = { generateContent };
