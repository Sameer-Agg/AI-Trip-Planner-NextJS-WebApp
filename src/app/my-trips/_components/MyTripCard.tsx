'use client'
import { ArrowBigRight } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { trip } from '../page'
import axios from 'axios'
import Link from 'next/link'

type props = {
    trip : trip
}
const MyTripCard = ({trip} : props) => {

    const [photoUrl, setPhotoUrl] = useState<string>('');
            useEffect(()=>{
                trip&&GetGoolePlaceDetail();
            }
        ,[trip])
        
            const GetGoolePlaceDetail = async ()=>{
                const result = await axios.post('/api/google-pace-detail',{
                    placename: trip.tripDetail.destination
                    
                    
                })
                console.log(result.data);
                
                if(result.data.e){
                    return;
                }
                setPhotoUrl(result.data);
            }
  return (
  <Link href={'/view-trip/'+trip?.tripId} className="p-6 mt-4 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-all duration-300">
  {/* Trip Image */}
  <div className="overflow-hidden  h-40  rounded-2xl mb-4 relative group">
                   

                       <Image
      src={photoUrl ? photoUrl : "/placeholder.jpg"}
      alt="Trip Image"
      fill
      className="w-full h-[200px] rounded-2xl absolute object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
    />
                    

    {/* Optional Overlay Gradient */}
    <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent rounded-2xl" />
  </div>

  {/* Trip Info */}
  <div className="flex flex-col space-y-2">
    <h2 className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
      {trip?.tripDetail?.origin}
      <ArrowBigRight className="text-orange-500 w-6 h-6" />
      {trip?.tripDetail?.destination}
    </h2>

    <p className="text-gray-600 text-sm sm:text-base">
      🕒 <span className="font-medium">{trip?.tripDetail?.duration}</span> trip
      with a <span className="font-medium text-orange-600">{trip?.tripDetail?.budget}</span> budget
    </p>

    <p className="text-gray-500 text-sm mt-1">
      🌍 Group Size: <span className="font-medium">{trip?.tripDetail?.group_size}</span>
    </p>
  </div>
</Link>

  )
}

export default MyTripCard