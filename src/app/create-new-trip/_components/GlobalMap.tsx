'use client'
import React, { useEffect, useRef } from 'react'
//@ts-ignore
import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl from 'mapbox-gl';
import { useTripDetails } from '@/app/provider';
import { Activity, Itinerary } from './ChatBox';

const GlobalMap = () => {

  
      //@ts-ignore
    const {tripDetails , setTripDetails} = useTripDetails();
  const mapContainerRef = useRef(null);
  const mapRef = useRef<mapboxgl.Map|null>(null);


  useEffect(()=>{

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_API_KEY || '';


     if(!mapRef.current){
    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current !,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-74.5, 40],
      zoom: 1.7,
      projection: 'globe'

    })
  }

  const markers : mapboxgl.Marker[] = [];

if(tripDetails?.itinerary){
  tripDetails.itinerary.forEach((itinerary:Itinerary)=>{
    itinerary.activities.forEach((activity:Activity)=>{
      if(activity?.geo_coordinates?.latitude && activity?.geo_coordinates?.longitude){
        const marker = new mapboxgl.Marker({color:'red'})
        .setLngLat([activity.geo_coordinates.longitude, activity.geo_coordinates.latitude])
        .setPopup(
         new mapboxgl.Popup({ offset: 25 }) // add popups
         .setText(`${activity.place_name} , ${activity.time_travel_each_location}`)
        )
        .addTo(mapRef.current!);
        markers.push(marker);

        mapRef.current?.flyTo({
          center: [activity.geo_coordinates.longitude, activity.geo_coordinates.latitude],
          zoom:10,
          essential: true // this animation is considered essential with respect to prefers-reduced-motion
        })
      }
    })
    
  })
}

return()=>{
  markers.forEach((marker)=>{marker.remove()})
}

  },[tripDetails])


  return (
    <div>
      <div ref={mapContainerRef} style={{width: '95%', height: '85vh' , borderRadius:20}}></div>
    </div>
  )
}

export default GlobalMap