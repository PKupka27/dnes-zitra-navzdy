/**
 * GET  /api/messages?weddingId=xxx  → vrátí zprávy pro danou svatbu
 * POST /api/messages                 → přidá novou zprávu
 *
 * Databáze: MongoDB Atlas, db = "dneszitranavzdy", collection = "messages"
 */
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

const DB = "dneszitranavzdy";
const COL = "messages";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const weddingId = searchParams.get("weddingId");

  if (!weddingId?.trim()) {
    return NextResponse.json({ error: "Chybí parametr weddingId" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const messages = await client
      .db(DB)
      .collection(COL)
      .find({ weddingId })
      .sort({ createdAt: 1 })
      .toArray();

    return NextResponse.json({
      messages: messages.map((m) => ({
        id: m._id.toString(),
        author: m.author,
        text: m.text,
        createdAt: m.createdAt,
        weddingId: m.weddingId,
      })),
    });
  } catch (err) {
    console.error("[messages GET]", err);
    return NextResponse.json({ error: "Chyba databáze" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { weddingId, author, text } = body as {
      weddingId?: string;
      author?: string;
      text?: string;
    };

    if (!weddingId?.trim()) return NextResponse.json({ error: "Chybí weddingId" }, { status: 400 });
    if (!author?.trim())    return NextResponse.json({ error: "Chybí jméno" }, { status: 400 });
    if (!text?.trim())      return NextResponse.json({ error: "Chybí text vzkazu" }, { status: 400 });
    if (author.length > 100) return NextResponse.json({ error: "Jméno je příliš dlouhé" }, { status: 400 });
    if (text.length > 600)   return NextResponse.json({ error: "Vzkaz je příliš dlouhý" }, { status: 400 });

    const doc = {
      _id: new ObjectId(),
      weddingId: weddingId.trim(),
      author: author.trim(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    const client = await clientPromise;
    await client.db(DB).collection(COL).insertOne(doc);

    return NextResponse.json({ success: true, id: doc._id.toString() }, { status: 201 });
  } catch (err) {
    console.error("[messages POST]", err);
    return NextResponse.json({ error: "Chyba databáze" }, { status: 500 });
  }
}
