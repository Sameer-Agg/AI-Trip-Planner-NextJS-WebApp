'use client'
import React, { useEffect, useState } from 'react'
import ChatBox from './_components/ChatBox'
import Itenary from './_components/Itenary'
import { useTripDetails } from '../provider';
import GlobalMap from './_components/GlobalMap';
import { Button } from '@/components/ui/button';
import { Globe, Globe2, Plane } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const CreateNewTrip = () => {
  //@ts-ignore
  const {tripDetails , setTripDetails} = useTripDetails();

  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(()=>{
    setTripDetails(null);
  },[])
   return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-10'>
        <div>
            {/* {Chatbox} */}
            <ChatBox />
        </div>
        <div className='col-span-2 relative'>
            {/* {Map and Trip Planner} */}

            { activeStep === 0 ? <Itenary /> : <GlobalMap/>}

            <Tooltip >
  <TooltipTrigger className=" hover:bg-gray-700 absolute bottom-10 left-[46%] rounded-xl">
    <Button onClick={()=>{setActiveStep(activeStep === 0 ? 1 : 0)}} size={'lg'} className="bg-black  hover:bg-gray-700 rounded-xl">{activeStep === 0 ? <Globe2/> : <Plane/>}</Button>
    </TooltipTrigger>
  <TooltipContent >
    Switch Between Map And Trip
  </TooltipContent>
</Tooltip>
            
        </div>
    </div>
  )
}

export default CreateNewTrip