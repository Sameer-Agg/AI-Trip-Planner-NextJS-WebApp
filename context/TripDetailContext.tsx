import { TripInfo } from "@/app/create-new-trip/_components/ChatBox";
import React, { createContext } from "react";
export type TripDetailContextType = {
  tripDetails: TripInfo | null;
  setTripDetails: React.Dispatch<React.SetStateAction<TripInfo | null>>;
}
export const TripDetailContext = createContext<TripDetailContextType | undefined>(undefined)