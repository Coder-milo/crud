import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Item from "@/models/item";

export async function GET() {
  await connectDB();
  const items = await Item.find();
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  const newItem = await Item.create(data);
  return NextResponse.json(newItem);
}
