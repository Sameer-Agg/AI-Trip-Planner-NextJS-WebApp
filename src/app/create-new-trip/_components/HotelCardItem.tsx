'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { Clock, ExternalLink, Star, Ticket, Timer, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Hotel } from './ChatBox';
import axios from 'axios';
import { platform } from 'os';

const HotelCardItem = ({hotel}: {hotel: Hotel}) => {
    const [photoUrl, setPhotoUrl] = useState<string>('');
    useEffect(()=>{
        hotel&&GetGoolePlaceDetail();
    }
,[hotel])

    const GetGoolePlaceDetail = async ()=>{
        const result = await axios.post('/api/google-pace-detail',{
            placename: hotel.hotel_name,
            
            
        })
        console.log(result.data);
        
        if(result.data.e){
            return;
        }
        setPhotoUrl(result.data);
    }
  return (
    
          <div className='flex flex-col gap-1'>
                      <Image className='rounded-lg shadow mb-2 object-cover' src={photoUrl?photoUrl:'/placeholder.jpg'} alt={hotel.hotel_name} width={400} height={200} />
                      <h3 className='font-semibold text-lg '>{hotel?.hotel_name}</h3>
                      <h3 className='text-gray-500 text-xs'>{hotel?.hotel_address}</h3>
        
                      <div className='flex gap-8 items-center'>
        
                      <p className='text-sm flex items-center gap-3 text-green-500'><Wallet/> {hotel?.price_per_night}</p>
                      <p className='text-yellow-500 flex items-center gap-2 '><Star/> {hotel?.rating}</p>
        
                      </div>
        
                       <Link href={`https://www.google.com/maps/search/?api=1&query=%27+${hotel?.hotel_name}`} target='_blank'>
                    <Button size={'sm'} variant={'outline'} className='hover:bg-primary hover:text-white w-full mt-2  flex items-center gap-2'>View</Button>
                       </Link>
                    {/* <p className='line-clamp-2 text-gray-500'>{hotel?.description}</p> */}
        
                    </div>
    
  )
}

export default HotelCardItem