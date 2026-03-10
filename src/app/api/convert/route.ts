import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const from = formData.get("from") as string;
    const to = formData.get("to") as string;

    if (!file || !from || !to) {
      return NextResponse.json({ error: "Missing parameters: file, from, to" }, { status: 400 });
    }

    const secret = process.env.CONVERT_API_SECRET;
    if (!secret || secret === "your-convert-api-key") {
      return NextResponse.json(
        { error: `API Key missing. Please add CONVERT_API_SECRET to your .env file to enable ${from.toUpperCase()} to ${to.toUpperCase()} conversion.` },
        { status: 503 }
      );
    }

    // ConvertAPI accepts file upload directly via multipart form data
    const externalFormData = new FormData();
    externalFormData.append("File", file);

    const response = await fetch(`https://v2.convertapi.com/convert/${from}/to/${to}?Secret=${secret}`, {
      method: "POST",
      body: externalFormData,
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("ConvertAPI error:", errText);
      try {
        const errJson = JSON.parse(errText);
        return NextResponse.json({ error: errJson.Message || "Conversion API error" }, { status: 502 });
      } catch {
        return NextResponse.json({ error: "External API conversion failed." }, { status: 502 });
      }
    }

    const data = await response.json();
    if (data.Files && data.Files.length > 0) {
      const fileData = data.Files[0].FileData; // base64 encoded
      const binary = Buffer.from(fileData, "base64");
      
      return new NextResponse(binary, {
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Disposition": `attachment; filename="${data.Files[0].FileName}"`
        }
      });
    }

    return NextResponse.json({ error: "Invalid response from conversion API." }, { status: 502 });

  } catch (error: any) {
    console.error("API error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
