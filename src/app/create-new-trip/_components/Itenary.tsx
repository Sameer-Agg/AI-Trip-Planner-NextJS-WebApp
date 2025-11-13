'use client'
import React, { useEffect, useState } from 'react'
import { Timeline } from "@/components/ui/timeline";
import Image from 'next/image';
import { ArrowLeft, Clock, ExternalLink, Star, Ticket, Timer, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import HotelCardItem from './HotelCardItem';
import DayPlanCard from './DayPlanCard';
import { useTripDetails } from '@/app/provider';
import { TripInfo } from './ChatBox';
// const TRIP_ITENARY = {
//     "destination": "Manali, Himachal Pradesh",
//     "duration": "5 Days, 4 Nights",
//     "origin": "Delhi, India",
//     "budget": "₹25,000 per person",
//     "group_size": "4 People",
//     "hotels": [
//       {
//         "hotel_name": "The Himalayan Resort & Spa",
//         "hotel_address": "Hadimba Temple Road, Manali, Himachal Pradesh 175131",
//         "price_per_night": "₹4,500",
//         "hotel_image_url": "https://example.com/images/the-himalayan-resort.jpg",
//         "geo_coordinates": { "latitude": 32.2503, "longitude": 77.1887 },
//         "rating": 4.6,
//         "description": "A luxury boutique resort offering scenic mountain views, heated pool, and elegant stone cottages with fireplaces."
//       },{
//         "hotel_name": "The Himalayan Resort & Spa",
//         "hotel_address": "Hadimba Temple Road, Manali, Himachal Pradesh 175131",
//         "price_per_night": "₹4,500",
//         "hotel_image_url": "https://example.com/images/the-himalayan-resort.jpg",
//         "geo_coordinates": { "latitude": 32.2503, "longitude": 77.1887 },
//         "rating": 4.6,
//         "description": "A luxury boutique resort offering scenic mountain views, heated pool, and elegant stone cottages with fireplaces."
//       }
//     ],
//     "itinerary": [
//       {
//         "day": 1,
//         "day_plan": "Departure from Delhi and arrival in Manali",
//         "best_time_to_visit_day": "Morning to Afternoon",
//         "activities": [
//           {
//             "place_name": "Delhi to Manali Bus Ride",
//             "place_details": "Overnight Volvo journey (approx. 12–13 hours). Enjoy the scenic beauty along the route.",
//             "place_image_url": "https://example.com/images/delhi-to-manali.jpg",
//             "geo_coordinates": { "latitude": 30.1575, "longitude": 77.3023 },
//             "place_address": "NH 3 Highway, Delhi to Manali Route",
//             "ticket_pricing": "₹1,200 per person",
//             "time_travel_each_location": "12 hrs",
//             "best_time_to_visit": "Night journey recommended"
//           }
//         ]
//       },
//       {
//         "day": 2,
//         "day_plan": "Local Manali sightseeing",
//         "best_time_to_visit_day": "Morning to Evening",
//         "activities": [
//           {
//             "place_name": "Hadimba Devi Temple",
//             "place_details": "A 16th-century wooden temple surrounded by cedar forests, dedicated to Goddess Hadimba.",
//             "place_image_url": "https://example.com/images/hadimba-temple.jpg",
//             "geo_coordinates": { "latitude": 32.2436, "longitude": 77.1892 },
//             "place_address": "Old Manali, Himachal Pradesh 175131",
//             "ticket_pricing": "Free entry",
//             "time_travel_each_location": "15 mins from hotel",
//             "best_time_to_visit": "Morning"
//           },
//           {
//             "place_name": "Manu Temple",
//             "place_details": "A historic temple dedicated to sage Manu, offering panoramic views of the valley.",
//             "place_image_url": "https://example.com/images/manu-temple.jpg",
//             "geo_coordinates": { "latitude": 32.2430, "longitude": 77.1873 },
//             "place_address": "Old Manali, Himachal Pradesh",
//             "ticket_pricing": "₹20 entry fee",
//             "time_travel_each_location": "10 mins from Hadimba Temple",
//             "best_time_to_visit": "Late Morning"
//           },
//           {
//             "place_name": "Mall Road",
//             "place_details": "Popular shopping street with cafes, souvenir shops, and mountain view restaurants.",
//             "place_image_url": "https://example.com/images/mall-road-manali.jpg",
//             "geo_coordinates": { "latitude": 32.2425, "longitude": 77.1889 },
//             "place_address": "Mall Road, Manali, Himachal Pradesh",
//             "ticket_pricing": "Free entry",
//             "time_travel_each_location": "10 mins from Manu Temple",
//             "best_time_to_visit": "Evening"
//           }
//         ]
//       },
//       {
//         "day": 3,
//         "day_plan": "Solang Valley Adventure Day",
//         "best_time_to_visit_day": "Morning to Afternoon",
//         "activities": [
//           {
//             "place_name": "Solang Valley",
//             "place_details": "Famous for adventure sports like paragliding, skiing (in winter), and ATV rides.",
//             "place_image_url": "https://example.com/images/solang-valley.jpg",
//             "geo_coordinates": { "latitude": 32.3181, "longitude": 77.1570 },
//             "place_address": "Solang Valley, Manali, Himachal Pradesh 175103",
//             "ticket_pricing": "₹700–₹2,000 (depending on activity)",
//             "time_travel_each_location": "45 mins from hotel",
//             "best_time_to_visit": "Early Morning to Noon"
//           }
//         ]
//       },
//       {
//         "day": 4,
//         "day_plan": "Rohtang Pass Excursion",
//         "best_time_to_visit_day": "Morning (closed Tuesdays)",
//         "activities": [
//           {
//             "place_name": "Rohtang Pass",
//             "place_details": "Snow-capped mountain pass offering mesmerizing views and snow activities.",
//             "place_image_url": "https://example.com/images/rohtang-pass.jpg",
//             "geo_coordinates": { "latitude": 32.3668, "longitude": 77.2472 },
//             "place_address": "Rohtang Pass, Leh–Manali Highway",
//             "ticket_pricing": "₹500 environmental permit + ₹1000 cab fare (shared)",
//             "time_travel_each_location": "2 hrs from Manali",
//             "best_time_to_visit": "Morning"
//           }
//         ]
//       },
//       {
//         "day": 5,
//         "day_plan": "Return journey to Delhi",
//         "best_time_to_visit_day": "Afternoon to Night",
//         "activities": [
//           {
//             "place_name": "Manali Departure",
//             "place_details": "Check-out from hotel, explore cafes, and board the bus for Delhi return.",
//             "place_image_url": "https://example.com/images/manali-departure.jpg",
//             "geo_coordinates": { "latitude": 32.2396, "longitude": 77.1887 },
//             "place_address": "Manali Bus Stand, Himachal Pradesh",
//             "ticket_pricing": "₹1,200 per person",
//             "time_travel_each_location": "12 hrs journey",
//             "best_time_to_visit": "Evening departure"
//           }
//         ]
//       }
//     ]
//   }



const Itenary = () => {
//@ts-ignore
  const {tripDetails , setTripDetails} = useTripDetails();
  const[tripsData , setTripsData] = useState<TripInfo | null>(null)

  useEffect(()=>{
    tripDetails && setTripsData(tripDetails);
  },[tripDetails])

    const data =  tripsData?[
    {
      title: "Recommended Hotels",
      content: (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          {tripsData?.hotels.map((hotel, index) => (
          <HotelCardItem key={index} hotel={hotel} />
          ))}
        </div>
      ),
    },
    ...tripsData?.itinerary.map((dayPlan , index) => ({
      title: `Day${dayPlan.day}`,
      content: (
        <div className='' key={index}>
          <p>Best Time: {dayPlan.best_time_to_visit_day}</p>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 '>

          {dayPlan.activities.map((activity,index)=>(
            <DayPlanCard key={index} activity={activity} />
          ))}

          </div>
        </div>
      )
    }))

  ]:[];
  return (
    <div className="relative w-full h-[83vh] overflow-y-auto  ">
      { tripsData?<Timeline data={data} tripData={tripsData} />: 
      <div>
      <h2 className='flex gap-2  absolute bottom-15 text-3xl font-bold left-20 text-white'><ArrowLeft/> Getting To Know you to Build Perfect Trip Here.....</h2>
      <Image src={'/travel.png'} alt='sample image' width={800} height={800} className='w-full h-full object-cover rounded-2xl'/>
    </div>
       }
    </div>
  );
}

export default Itenary