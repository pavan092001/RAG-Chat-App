// import { OpenAI } from "openai";
// import { hiteshPersona } from "./hiteshsirpersona.js";
// import { piyushPersona } from "./piyushPersona.js";
// import { createSystemPrompt } from "./createSystemPersona.js";
// import { pdfIndexing } from "./indexing.js";


// // export async function POST(req, res) {
// //   try {
// //     const body = await req.json();
// //     const prompt = body.input;
// //     const fileIndexing =body.fileIndexing;
// //     const textIndexing = body.textIndexing;
    
    
// //     if(fileIndexing){ 
// //         const response = await pdfIndexing();
// //     }

// //     return Response.json({ response: reply });
// //   } catch (e) {
// //     console.log(e);
// //     return Response.json({ error: "Error in Chating" });
// //   }
// // }


// export async function POST(req) {
//   const formData = await req.formData();

//   // Get textarea input
//   const ragInput = formData.get("ragInput");

//   // Get file
//   const file = formData.get("file");

//   let filePath = null;
//   if (file) {
//     // Save uploaded file to /tmp (or anywhere you like)
//     const bytes = await file.arrayBuffer();
//     const buffer = Buffer.from(bytes);

//     filePath = path.join(process.cwd(), "tmp", file.name);
//     await fs.writeFile(filePath, buffer);
//   }


//   return NextResponse.json({
//     success: true,
//     message: "Data received successfully",
//     ragInput,
//     filePath,
//   });
// }

import { NextResponse } from "next/server";
import { pdfIndexing, textIndexingFromString } from "./indexing.js"; // adjust path

export async function POST(req) {
  try {
    const formData = await req.formData();

    // Get text input
    const ragInput = formData.get("ragInput");

    // Get file
    const file = formData.get("file");

    if (file) {

      // Convert uploaded file into buffer
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // ✅ Call PDF indexing
      await pdfIndexing(buffer);
      return NextResponse.json({
        success: true,
        type: "pdf",
        message: "PDF indexed successfully",
        fileName: file.name,
      });
    }

    if (ragInput && ragInput.trim() !== "") {
      // ✅ Call text indexing
      await textIndexingFromString(ragInput);
      return NextResponse.json({
        success: true,
        type: "text",
        message: "Text indexed successfully",
      });
    }

    return NextResponse.json({
      success: false,
      message: "No file or text provided",
    });
  } catch (error) {
    console.error("❌ Error in indexing API:", error);
    return NextResponse.json(
      { success: false, message: "Error during indexing", error: error.message },
      { status: 500 }
    );
  }
}
