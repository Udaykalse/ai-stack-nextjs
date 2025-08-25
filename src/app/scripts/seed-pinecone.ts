import { config } from "dotenv";
import path from "path";
import { getPineconeClient } from "../lib/pinecone";
import { InferenceClient } from "@huggingface/inference";
config({ path: path.resolve(__dirname, "../../../.env.local") });
import products from "../data/products.json";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { metadata } from "../layout";

const seedPinecone = async () => {
  try {
    const indexName = process.env.PINECONE_INDEX_NAME || "";
    const pinecone = getPineconeClient();
    const index = pinecone.Index(indexName);
    const hf = new InferenceClient(process.env.HF_TOKEN);
    //
    const batchSize = 10;
    for (let i = 0; i < products.length; i += batchSize) {
      const batch = products.slice(i, i + batchSize);
      //
      const embeddings = await hf.featureExtraction({
        model: process.env.EMBEDDING_MODEL,
        inputs: batch.map((p) => `${p.name}:${p.description}`),
      });

      //
      const upsertRequest = batch.map((product, idx) => ({
        id: product.id,
        values: Array.isArray(embeddings[idx])
          ? (embeddings[idx].flat(Infinity) as number[])
          : [embeddings[idx] as number],
        metadata: {
          ...product,
          colors: product.colors.join("|"),
          features: product.features.join("|"),
        },
      }));

      await index.upsert(upsertRequest);
      console.log(`Process batch ${i / batchSize + 1}`);
    }
    console.log("Succeessfully seeded On pinecone DB");
  } catch (error) {
    console.log("Error Seedinf pinecone ", error);
    process.exit();
  }
};

seedPinecone();
