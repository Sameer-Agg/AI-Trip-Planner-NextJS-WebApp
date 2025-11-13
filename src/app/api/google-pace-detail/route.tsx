import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { placename } = await req.json();

    if (!placename) {
      return NextResponse.json({ error: "Missing placename" }, { status: 400 });
    }

    const BASE_URL = "https://places.googleapis.com/v1/places:searchText";

    const config = {
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": process.env.GOOGLE_PLACE_API_KEY, // ✅ Correct header name
        "X-Goog-FieldMask":
          "places.photos,places.displayName,places.id,places.formattedAddress,places.rating",
      },
    };

    const body = {
      textQuery: placename,
    };

    const result = await axios.post(BASE_URL, body, config);
    const placeRefName = result.data.places[0]?.photos[0]?.name

    const PHOTO_REF_URL = `https://places.googleapis.com/v1/${placeRefName}/media?maxHeightPx=1000&maxWidthPx=1000&key=${process.env.GOOGLE_PLACE_API_KEY}`;
    return NextResponse.json(PHOTO_REF_URL);
  } catch (error: any) {
    console.error("Google API Error:", error.response?.data || error.message);

    return NextResponse.json(
      {
        error: "Failed to fetch Google Places data",
        details: error.response?.data || error.message,
      },
      { status: 500 }
    );
  }
}
