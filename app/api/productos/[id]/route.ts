
// app/api/items/[id]/route.ts
import { connectDB } from "@/lib/mongodb";
import Item from "@/models/item";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

type Params = { params: { id: string } };

async function ensureDB() {

  await connectDB();
}

export async function GET(req: Request, { params }: Params) {
  try {
    await ensureDB();
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    const item = await Item.findById(id);
    if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json(item, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: Params) {
  try {
    await ensureDB();
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    const data = await req.json();
    // Validar/filtrar 'data' aquí
    const updated = await Item.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json(updated, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: Params) {
  try {
    await ensureDB();
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    const deleted = await Item.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });

    // 204 No Content es apropiado, pero aquí devolvemos mensaje para claridad
    return NextResponse.json({ message: "Deleted" }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
