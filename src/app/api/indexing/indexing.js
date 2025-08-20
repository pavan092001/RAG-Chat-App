import 'dotenv/config';
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { OpenAIEmbeddings } from '@langchain/openai';
import { QdrantVectorStore } from '@langchain/qdrant';
import { Document } from "@langchain/core/documents";

export async function pdfIndexing(buffer) {

  const blob = new Blob([buffer], { type: "application/pdf" });
  const loader = new PDFLoader(blob);

  // Page by page load the PDF file
  const docs = await loader.load();

  // Ready the client OpenAI Embedding Model
  const embeddings = new OpenAIEmbeddings({
    model: 'text-embedding-3-small',
  });

  const vectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, {
    url: 'http://localhost:6333',
    collectionName: 'my-collection',
  });

  console.log('Indexing of documents done...');
}

export async function textIndexingFromString(text) {
  if (!text || text.trim() === "") {
    console.log("No text provided for indexing");
    return;
  }

  // Wrap string into a LangChain Document
  const docs = [new Document({ pageContent: text })];

  // Initialize embeddings
  const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-small",
  });

  // Store vectors in Qdrant
  const vectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, {
    url: "http://localhost:6333",
    collectionName: "my-collection",
  });

  console.log("✅ Text indexing completed successfully");
}