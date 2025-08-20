import { chat } from "./chatApi";


export async function POST(req, res) {
  try {
    const body = await req.json();
    let prompt = body.body;
    console.log("User :- ",prompt)
    const reply = await chat(prompt);
    // console.log(finalPromptMessage);
    return Response.json({ response: reply });
  } catch (e) {
    console.log(e);
    return Response.json({ error: "Error in Chating" });
  }
}
