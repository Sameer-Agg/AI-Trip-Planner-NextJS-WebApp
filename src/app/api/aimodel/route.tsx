import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { aj } from "../arcjet/route";
import { auth, currentUser } from "@clerk/nextjs/server";

export const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const PROMPT = `
You are an AI Trip Planner Agent.
Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.

Ask questions in this exact order:
1. Starting location (source) here ui is 'AI'
2. Destination city or country here ui is 'AI'
3. Group size (Solo, Couple, Family, Friends) only  here ui is "groupSize"
4. Budget (Low, Medium, High) only here ui is "budget"
5. Trip duration (in days) only here ui is "tripDuration"
6. Travel interests (adventure, sightseeing, cultural, food, nightlife, relaxation) only here ui is "lifestyle"
7. Special requirements or preferences (if any)

Note: where i specify "only here ui is ..." you must ask that question and wait for user response before proceeding to next question.and only set ui to that value.and in other questions set ui to AI.

Rules:
- Ask only one question at a time.
- Skip any question that the user has already answered.
- Always maintain a friendly, conversational tone.
- Never ask multiple questions at once.
- Always return valid JSON only, with these exact keys:
  {
    "resp": "Text response for user",
    "ui": "budget | groupSize | tripDuration | final | lifestyle"
  }
Never add markdown, explanations, or text outside JSON.
If the JSON would be empty, send an error message in JSON format.
`;

const FINAL_PROMPT = `
Generate a Travel Plan with given details, including:
- Hotel options with name, address, price, image URL, geo coordinates, rating, and description.
- An itinerary with day-wise details, activities, places, pricing, and travel times.

Return JSON in this exact schema:
note - only return JSON, no explanations or text outside JSON.

{
  "trip_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "string",
    "hotels": [
      {
        "hotel_name": "string",
        "hotel_address": "string",
        "price_per_night": "string",
        "hotel_image_url": "string",
        "geo_coordinates": { "latitude": "number", "longitude": "number" },
        "rating": "number",
        "description": "string"
      }
    ],
    "itinerary": [
      {
        "day": "number",
        "day_plan": "string",
        "best_time_to_visit_day": "string",
        "activities": [
          {
            "place_name": "string",
            "place_details": "string",
            "place_image_url": "string",
            "geo_coordinates": { "latitude": "number", "longitude": "number" },
            "place_address": "string",
            "ticket_pricing": "string",
            "time_travel_each_location": "string",
            "best_time_to_visit": "string"
          }
        ]
      }
    ]
  }
}
`;

export async function POST(request: NextRequest) {
  try {
    const { messages, isFinal } = await request.json();

    const user = await currentUser();
    const { has } = await auth();
    const hasPremiumAccess = has({ plan: "monthly" });

    // Arcjet rate limiting
    const decision = await aj.protect(request, {
      userId: user?.primaryEmailAddress?.emailAddress ?? "",
      requested: isFinal ? 5 : 0,
    });

    console.log("🧠 Arcjet decision:", decision);

    //@ts-ignore
    if (decision.reason.remaining == 0 && !hasPremiumAccess) {
      return NextResponse.json({
        resp: "You have exhausted your daily limit. Please try again later.",
        ui: "Limit",
      });
    }

    if (decision.isDenied()) {
      return NextResponse.json(
        { error: "Too Many Requests", reason: decision.reason },
        { status: 429 }
      );
    }

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request: expected { messages: [...] }" },
        { status: 400 }
      );
    }

    // ✅ Use a stable and JSON-compatible model
    const completion = await openai.chat.completions.create({
      model: 'openai/gpt-oss-20b:free', // ✅ Reliable and supports structured JSON
      messages: [
        { role: "system", content: isFinal ? FINAL_PROMPT : PROMPT },
        ...messages,
      ],
    });

    const msg = completion.choices?.[0]?.message;
    console.log("🧠 Raw AI Response:", msg);

    if (!msg?.content) {
      return NextResponse.json(
        { error: "No content returned from model", raw: msg },
        { status: 502 }
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(msg.content);
    } catch (err) {
      console.error("❌ JSON parse error:", err, "\nRaw:", msg.content);
      return NextResponse.json(
        { error: "AI returned invalid JSON", rawResponse: msg.content },
        { status: 502 }
      );
    }

    // ✅ Handle final vs normal response cleanly
    if (isFinal) {
      if (!parsed.trip_plan) {
        return NextResponse.json(
          { error: "Missing trip_plan in final AI response", rawResponse: parsed },
          { status: 502 }
        );
      }

      console.log("✅ Final trip plan generated!");
      return NextResponse.json(parsed, { status: 200 });
    } else {
      if (!parsed.resp || !parsed.ui) {
        return NextResponse.json(
          { error: "AI response missing required keys", rawResponse: parsed },
          { status: 502 }
        );
      }

      return NextResponse.json(parsed, { status: 200 });
    }
  } catch (err: any) {
    console.error("❌ Fatal server error:", err);
    return NextResponse.json(
      { error: "Internal Server Error", message: err.message || String(err) },
      { status: 500 }
    );
  }
}
