'use client'
import { useTripDetails, useUserDetails } from '@/app/provider';
import { useConvex } from 'convex/react';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { api } from '../../../../convex/_generated/api';
import { trip } from '@/app/my-trips/page';
import Itenary from '@/app/create-new-trip/_components/Itenary';
import GlobalMap from '@/app/create-new-trip/_components/GlobalMap';

const ViewTrip = () => {
    const {tripid} = useParams();
    const {userDetails , setUserDetails} = useUserDetails();
    const convex = useConvex();
    const [tripData, setTripData] = useState<trip>();
    //@ts-ignore
  const {tripDetails , setTripDetails} = useTripDetails();

    useEffect(()=>{
        userDetails&& GetTrip();
    },[userDetails])
    const GetTrip = async () =>{
        const result = await convex?.query(api.tripDetails.GetTripDetailsbyID,{
            uid: userDetails?._id,
            tripId: tripid?.toString() ?? ''
        });
        console.log(result);
        setTripData(result);
        setTripDetails(result.tripDetail);
    }
  return (
    <div className='grid grid-cols-5'>
      <div className='col-span-3'>
        <Itenary />
      </div>
      <div className='col-span-2'>
        <GlobalMap />
      </div>
    </div>
  )
}

export default ViewTrip