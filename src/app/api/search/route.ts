import { getPineconeClient } from "@/app/lib/pinecone";
import { InferenceClient } from "@huggingface/inference";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const hf = new InferenceClient(process.env.HF_TOKEN);
    const { query } = await req.json();
    // generate emb
    const response = await hf.featureExtraction({
      model: process.env.EMBEDDING_MODEL,
      inputs: query,
    });

    //   convert res to falt num array
    const normalizeEmbedding = (embedding: unknown): number[] => {
      if (typeof embedding === "number") {
        return [embedding];
      }
      if (Array.isArray(embedding)) {
        return embedding
          .flatMap((item) => (Array.isArray(item) ? item : [item]))
          .map(Number);
      }
      throw new Error("Invalid embedding format");
    };

    // get properly formatted embedding
    const embedding = normalizeEmbedding(response);

    // qqury pinecone DB
    const indexName = process.env.PINECONE_INDEX_NAME || "";
    const pinecone = getPineconeClient();
    const result = await pinecone.Index(indexName).query({
      vector: embedding as number[],
      topK: 10,
      includeMetadata: true,
    });

    // format result
    const products = result.matches.map((match) => ({
      ...match.metadata,
      colors:
        typeof match.metadata?.colors === "string"
          ? match.metadata.colors.split("|")
          : [],
      features:
        typeof match.metadata?.features === "string"
          ? match.metadata.features.split("|")
          : [],
    }));
    return NextResponse.json(products);
  } catch (error) {
    console.log("Search Error: -  ", error);
    return NextResponse.json({
      error: "Internal Server Error:- ",
      status: 500,
    });
  }
};
