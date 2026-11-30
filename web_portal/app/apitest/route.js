import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabaseClient";

export async function POST(req) {
  const {
    bed_number,
    heart_rate,
    spo2,
    temperature,
    blood_pressure_upper,
    blood_pressure_lower,
  } = await req.json();

  const vitals = {
    bed_number,
    heart_rate,
    spo2,
    temperature,
    blood_pressure_upper,
    blood_pressure_lower,
  };

  const { error } = await supabase.from("patient_vitals").insert([vitals]);

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Vitals submitted successfully", vitals });
}
