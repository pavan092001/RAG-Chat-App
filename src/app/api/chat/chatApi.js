import "dotenv/config";
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import OpenAI from "openai";

const client = new OpenAI();

export async function chat(userQuery) {
  const lastUserQuery = userQuery[userQuery.length - 1].content;
  const query = await rephraseQuery(userQuery);

  console.log(`Repharsed Query ${query}`)
  // Ready the client OpenAI Embedding Model
  const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-small",
  });

  const vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    {
      url: "http://localhost:6333",
      collectionName: "my-collection",
    }
  );

  const vectorSearcher = vectorStore.asRetriever({
    k: 3,
  });

  const relevantChunk = await vectorSearcher.invoke(query);

  const SYSTEM_PROMPT = `
    You are an AI assistant who helps resolving user query based on the
    context available to you from a PDF file and the text with the content and page number.

    Only ans based on the available context from file only.

    Context:
    ${JSON.stringify(relevantChunk)}
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...userQuery
    ],
  });

  const res = response.choices[0].message.content;
  return res;
}
 
async function rephraseQuery(messages) {
  const lastUserQuery = messages[messages.length - 1].content;

  const contextualizedQueryPrompt = `
    You are given a conversation history and the latest user question.
    Rephrase the user's question into a standalone question.

    Conversation History:
    ${messages.map((m) => `${m.role.toUpperCase()}: ${m.content}`).join("\n")}

    User's latest question: ${lastUserQuery}
    Rephrased standalone question:
    `;

  const response = await client.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [{ role: "system", content: contextualizedQueryPrompt }],
    temperature: 0, // keep it deterministic
  });

  return response.choices[0].message.content.trim();
}
