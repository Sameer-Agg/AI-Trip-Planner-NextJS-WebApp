'use client'
import { Button } from '@/components/ui/button';
import { useConvex } from 'convex/react';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { api } from '../../../convex/_generated/api';
import { useUserDetails } from '../provider';
import { TripInfo } from '../create-new-trip/_components/ChatBox';
import { ArrowBigRight } from 'lucide-react';
import Image from 'next/image';
import MyTripCard from './_components/MyTripCard';

export type trip = {
  tripId : any , 
  tripDetail :TripInfo,
  _id : string
}

const MyTrips = () => {
    const {userDetails , setUserDetails} = useUserDetails();
    const [mtrips, setMTrips] = useState<trip[]>([]);
    const convex = useConvex();
    const GetUserTrips = async ()=>{
        const result = await convex.query(api.tripDetails.GetUserTrips,{
            uid: userDetails?._id
        });
        console.log(result);
        setMTrips(result);
    }
    useEffect(()=>{

        userDetails&& GetUserTrips()
    }, [userDetails])
  return (
    <div className='px-10 p-10 md:px-24 lg:px-48'>
        <h1 className='font-bold text-3xl mb-10'>My Trips</h1>
        {mtrips.length === 0 ? <div className='p-10  rounded-2xl flex flex-col items-center justify-center gap-5 mt-6'>
             <p className='  pl-10 text-gray-500'>You have no trips planned yet. Start by creating a new trip!</p>
             <Link href={'/create-new-trip'}>
             <Button className=' bg-orange-500 hover:bg-orange-600 text-white'>Create New Trip</Button>
             </Link>
            </div> : null   }

            <div className='grid grid-cols-2 md:grid-cols-4  gap-10 mt-6  rounded-2xl p-5'>
        {mtrips.map((trip:any, index:number)=>(
         <MyTripCard  key={index} trip={trip}/>
        ))}
            </div>
    </div>
  )
}

export default MyTrips