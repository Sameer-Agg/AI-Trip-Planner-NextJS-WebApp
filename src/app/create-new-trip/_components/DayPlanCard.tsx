'use client'
import { Button } from '@/components/ui/button'
import { Clock, ExternalLink, Ticket, Timer } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Activity } from './ChatBox'
import axios from 'axios'


export type Props = {
activity: Activity
}
const DayPlanCard = ({activity}:Props) => {

    const [photoUrl, setPhotoUrl] = useState<string>('');
        useEffect(()=>{
            activity&&GetGoolePlaceDetail();
        }
    ,[activity])
    
        const GetGoolePlaceDetail = async ()=>{
            const result = await axios.post('/api/google-pace-detail',{
                placename: activity.place_name+':'+activity.place_address,
                
                
            })
            console.log(result.data);
            
            if(result.data.e){
                return;
            }
            setPhotoUrl(result.data);
        }
  return (
   <div  className=' relative hover:border-primary border-2 transition-all ease-in rounded-xl p-2 my-1 h-[50vh]'>

                <div className='relative w-full h-40 '>

                 <Image src={photoUrl?photoUrl:'/placeholder.jpg'} fill alt={activity.place_name} className='object-cover rounded-xl overflow-hidden' />
                </div>
                 <h2 className='font-semibold text-lg '>{activity.place_name}</h2>
                 <p className=' text-gray-500 line-clamp-1 text-xs'>{activity.place_details}</p>
   
                 
   
                 <h2 className='flex gap-2 items-center text-blue-500 text-md my-1'><Ticket /> {activity.ticket_pricing}</h2>
                 <p className=' flex gap-2 items-center text-primary text-sm'><Clock/> {activity.time_travel_each_location}</p>
                 
   
                 <p className=' flex gap-2 items-center my-1'><Timer/> {activity.best_time_to_visit}  </p>
                 
                 <Link href={`https://www.google.com/maps/search/?api=1&query=%27+${activity?.place_name}`} target='_blank'>
                 <Button size={'sm'} variant={'outline'} className='hover:bg-primary hover:text-white w-full mt-2 absolute bottom-4 left-0 flex items-center gap-2'>View <ExternalLink /></Button>
                 </Link>
               </div>
  )
}

export default DayPlanCard