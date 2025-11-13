"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { Loader, Send } from "lucide-react";
import React, { useEffect } from "react";
import EmptyBoxState from "./EmptyBoxState";
import GroupSizeUi from "./GroupSizeUi";
import BudgetUi from "./BudgetUi";
import TripDurationUi from "./TripDurationUi";
import FinalUi from "./FinalUi";
import LifestyleUi from "./LifestyleUi";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useTripDetails, useUserDetails } from "@/app/provider";
import { v4 as uuidv4 } from "uuid";
import { Id } from "../../../../convex/_generated/dataModel";


// ---------------- Types ----------------
type Message = {
  role: string;
  content: string;
  ui?: string;
};

export type TripInfo = {
  budget: string;
  destination: string;
  duration: string;
  group_size: string;
  origin: string;
  hotels: Hotel[];
  itinerary: Itinerary[];
};

export type Hotel = {
  hotel_name: string;
  hotel_address: string;
  price_per_night: string;
  hotel_image_url: string;
  geo_coordinates: {
    latitude: number;
    longitude: number;
  };
  rating: number;
  description: string;
};

export type Activity = {
  place_name: string;
  place_details: string;
  place_image_url: string;
  geo_coordinates: {
    latitude: number;
    longitude: number;
  };
  place_address: string;
  ticket_pricing: string;
  time_travel_each_location: string;
  best_time_to_visit: string;
};

export type Itinerary = {
  day: number;
  day_plan: string;
  best_time_to_visit_day: string;
  activities: Activity[];
};

// ---------------- Component ----------------
const ChatBox = () => {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [userInput, setUserInput] = React.useState<string>("");
  const [isFinal, setIsFinal] = React.useState(false);
  const [isTripLoading, setIsTripLoading] = React.useState(false);
  const [tripData, setTripData] = React.useState<TripInfo | null>(null);

  // ✅ Convex + Context
  const SaveTripDetail = useMutation(api.tripDetails.CreateTripDetails);
  //@ts-ignore
  const { tripDetails, setTripDetails } = useTripDetails();
  const { userDetail } = useUserDetails();

  // ---------------- Send Logic ----------------
  const onsend = async (inputText?: string) => {
    const textToSend = inputText ?? userInput;
    if (!textToSend.trim()) return;

    const newMessage: Message = { role: "user", content: textToSend };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setUserInput("");
    setLoading(true);

    try {
      const result = await axios.post("/api/aimodel", {
        messages: updatedMessages,
        isFinal: isFinal,
      });

      const data = result.data;

      if (data.error) {
        console.error("❌ Server returned error:", data.error);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Oops! Something went wrong 😅. Try again!",
          },
        ]);
      } else {
        if (!isFinal) {
          // ✅ Normal AI flow
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: data.resp, ui: data.ui },
          ]);
        }else {
  console.log("✅ FINAL TRIP DATA RECEIVED FROM AI:");
  console.log(data.trip_plan);

  const tripId = uuidv4();

  const safeUserId = userDetail?._id ?? "usertable_test_1"; // 👈 fallback ID for testing

  const result = await SaveTripDetail({
  tripDetail: data.trip_plan,
  tripId: tripId,
  // 👇 Use your real Convex ID or dynamic one
  userId: "j57fd9g4t7va9734m7nj9cyeh57tz8kb" as Id<"UserTable">,
});
  console.log("✅ Saved Trip to Convex:", result);

  setTripData(data.trip_plan);
  setTripDetails(data.trip_plan);
  setIsTripLoading(false);
}
      }
    } catch (error) {
      console.error("❌ Axios or Convex error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "okhay!!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Render UI Components ----------------
  const RenderGenAI = (ui: string) => {
    if (ui === "budget") return <BudgetUi OnSelectedOption={(v: string) => onsend(v)} />;
    if (ui === "groupSize") return <GroupSizeUi OnSelectedOption={(v: string) => onsend(v)} />;
    if (ui === "tripDuration") return <TripDurationUi OnSelectedOption={(v: string) => onsend(v)} />;
    if (ui === "lifestyle") return <LifestyleUi OnSelectedOption={(v: string) => onsend(v)} />;

    if (ui === "final") {
      return (
        <FinalUi
          tripData={tripData}
          isLoading={isTripLoading}
          onViewTrip={() => {
            // ✅ Enable loader and send real AI request
            setIsTripLoading(true);
            onsend("Ok great, show me the final plan");
          }}
        />
      );
    }
    return null;
  };

  // ---------------- Detect Final Step ----------------
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.ui === "final") {
      setIsFinal(true);
      setIsTripLoading(true);
    }
  }, [messages]);

  // ---------------- UI ----------------
  return (
    <div className="h-[80vh] flex flex-col ">
      {messages.length === 0 && (
        <EmptyBoxState onSelectOption={(v: string) => onsend(v)} />
      )}

      <section className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg: Message, idx) =>
          msg.role === "user" ? (
            <div className="flex justify-end mt-2" key={idx}>
              <div className="max-w-lg bg-primary text-white px-4 py-2 rounded-lg">
                {msg.content}
              </div>
            </div>
          ) : (
            <div className="flex justify-start mt-2" key={idx}>
              <div className="max-w-lg bg-gray-200 text-gray-800 px-4 py-2 rounded-lg">
                {msg.content}
                {RenderGenAI(msg.ui ?? "")}
              </div>
            </div>
          )
        )}

        {loading && (
          <div className="flex justify-start mt-2">
            <div className="max-w-lg bg-gray-200 text-gray-800 px-4 py-2 rounded-lg flex items-center gap-2">
              <Loader className="animate-spin h-4 w-4" />
              <span>Thinking...</span>
            </div>
          </div>
        )}
      </section>

      <section>
        <div className="border rounded-2xl p-4 relative">
          <Textarea
            placeholder="Start typing your message..."
            className="w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none"
            onChange={(e) => setUserInput(e.target.value)}
            value={userInput}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onsend();
              }
            }}
          />
          <Button
            size={"icon"}
            className="absolute bottom-5 right-6"
            onClick={() => onsend()}
            disabled={loading}
          >
            {loading ? <Loader className="animate-spin h-4 w-4" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ChatBox;
