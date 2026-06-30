import { NextResponse } from "next/server";

function status(value: string | undefined) {
  return value ? "presente" : "falta";
}

export async function GET() {
  return NextResponse.json({
    NEXT_PUBLIC_SUPABASE_URL: status(process.env.NEXT_PUBLIC_SUPABASE_URL),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: status(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: status(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
    SUPABASE_URL: status(process.env.SUPABASE_URL),
    SUPABASE_SERVICE_ROLE_KEY: status(process.env.SUPABASE_SERVICE_ROLE_KEY)
  });
}
