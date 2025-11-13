"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface TripDurationUiProps {
  OnSelectedOption: (days: string) => void;
}

const TripDurationUi = ({ OnSelectedOption }: TripDurationUiProps) => {
  const [days, setDays] = useState(3);

  return (
    <div className="flex flex-col items-center bg-white rounded-2xl p-6 shadow-md mt-3 w-full max-w-sm">
      <h3 className="text-lg font-semibold mb-4 text-center">
        How many days do you want to travel?
      </h3>
      <div className="flex items-center justify-center gap-4 mb-4">
        <Button
          variant="outline"
          className="rounded-full w-10 h-10"
          onClick={() => setDays((d) => Math.max(1, d - 1))}
        >
          -
        </Button>
        <span className="text-xl font-bold">{days} Days</span>
        <Button
          variant="outline"
          className="rounded-full w-10 h-10"
          onClick={() => setDays((d) => d + 1)}
        >
          +
        </Button>
      </div>
      <Button
        className="bg-orange-500 hover:bg-orange-600 text-white px-6 rounded-full"
        onClick={() => OnSelectedOption(`${days} Days`)}
      >
        Confirm
      </Button>
    </div>
  );
};

export default TripDurationUi;
