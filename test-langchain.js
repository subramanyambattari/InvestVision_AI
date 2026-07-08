const { ChatGoogleGenerativeAI } = require('@langchain/google-genai');

async function main() {
  try {
    const model = new ChatGoogleGenerativeAI({
      modelName: "gemini-2.5-flash",
      apiKey: process.env.GEMINI_API_KEY,
    });
    console.log("Model initialized");
    const res = await model.invoke("Hello");
    console.log(res);
  } catch (err) {
    console.error(err);
  }
}

main();
