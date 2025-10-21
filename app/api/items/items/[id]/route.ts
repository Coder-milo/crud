import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Item from "@/models/item";

type Params = { params: { id: string } };

export async function GET(_req: Request, { params }: Params) {
  await connectDB();
  const item = await Item.findById(params.id);
  return NextResponse.json(item);
}

export async function PUT(req: Request, { params }: Params) {
  await connectDB();
  const data = await req.json();
  const updated = await Item.findByIdAndUpdate(params.id, data, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: Params) {
  await connectDB();
  await Item.findByIdAndDelete(params.id);
  return NextResponse.json({ message: "Deleted" });
}
