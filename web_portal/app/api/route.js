import { NextResponse } from "next/server";
import { getSync as getImageDataFromBuffer } from "@andreekeberg/imagedata";
import jsQR from "jsqr";
import { supabase } from "../../../lib/supabaseClient";

async function getHealthMetrics(bed_number) {
  const { data, error } = await supabase
    .from("patient_vitals")
    .select("*")
    .eq("bed_number", bed_number)
    .order("created_at", { ascending: false })
    .limit(1);

  if (error) {
    console.error("Error fetching data:", error);
    return null;
  }
  return data ? data[0] : null;
}

export async function GET(req) {
  const name = req.nextUrl.searchParams.get("name") || "World";
  return NextResponse.json({ message: `Hello, ${name}!` });
}

export async function POST(req) {
  const data = await req.json();
  const base64Image = data.img;
  const imageBuffer = Buffer.from(base64Image, "base64");
  const qrArray = getImageDataFromBuffer(imageBuffer);
  const code = jsQR(qrArray.data, qrArray.width, qrArray.height);

  if (!code) {
    return NextResponse.json({ message: "No QR code detected" }, { status: 400 });
  }

  let response = { message: code.data };
  const parts = response.message.split(" ");
  const tableNumber = parseInt(parts[parts.length - 1], 10);

  if (code.data.includes("number") && !isNaN(tableNumber)) {
    const healthMetrics = await getHealthMetrics(tableNumber);
    response = {
      ...response,
      healthMetrics,
    };
  }

  return NextResponse.json(response);
}
