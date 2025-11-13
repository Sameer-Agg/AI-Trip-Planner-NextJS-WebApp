"use client";

import { Button } from "@/components/ui/button";
import { Plane, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type TripInfo = {
  budget: string;
  destination: string;
  duration: string;
  group_size: string;
  origin: string;
  hotels: any;
  itinerary: any;
};

interface FinalUiProps {
  tripData: TripInfo | null;
  isLoading: boolean;
  onViewTrip: () => void;
}

const FinalUi = ({ tripData, onViewTrip }: FinalUiProps) => {
  // ✅ keep trip data in local state (for now)

  const [loading , setLoading] = useState(true);
  const [localTripData, setLocalTripData] = useState<TripInfo | null>(tripData);

 useEffect(() => {
    if (tripData) {setLocalTripData(tripData)}
    setLoading(false);
  }, [tripData]);
console.log(localTripData);
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center mt-3 border"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Plane className="animate-pulse text-orange-500 mb-2" />
      <div className="flex items-center justify-center gap-2 mb-2 text-orange-500 font-semibold text-lg">
        ✈️ Planning your dream trip...
      </div>

      <p className="text-gray-500 text-sm mb-4">
        Gathering best destinations, activities, and travel details for you.
      </p>

      <Button
  onClick={onViewTrip}
  disabled={loading} // ✅ only disabled while generating trip data
  className="bg-orange-500 hover:bg-orange-600 text-white w-full py-5 rounded-full flex items-center justify-center transition"
>
  {loading ? (
    <>
      <Loader2 className="animate-spin mr-2 h-5 w-5" />
      Generating itinerary...
    </>
  ) : (
    "View Trip"
  )}
</Button>

    </motion.div>
  );
};

export default FinalUi;
