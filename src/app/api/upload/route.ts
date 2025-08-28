// app/api/upload/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { dataUrl } = await req.json(); // expect base64 file data (small demo)
  const form = new FormData();
  form.append("file", dataUrl);
  form.append("upload_preset", process.env.CLOUDINARY_UPLOAD_PRESET!);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: form,
  });
  const json = await res.json();
  return NextResponse.json(json);
}
