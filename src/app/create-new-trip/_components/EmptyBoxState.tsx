import React from 'react'
import { Suggestions } from '@/_components/Hero'
const EmptyBoxState = ({onSelectOption}:any) => {

   
  return (
    <div className='mt-7'>
        <h2 className='font-bold text-center text-3xl'>Start Planning New <strong className='text-primary'>Trip</strong> With AI</h2>
        <p className='text-center text-gray-400 mt-2'>Discover personalized travel itineraries, find the best destinations, and plan your dream vacation effortlessly with the power of Al. Let our smart assistant do the hard work while you enjoy the journey.</p>

         <div className='flex flex-col gap-5 mt-10'>
                    {Suggestions.map((sugg,key)=>(
                        <div key={key}
                        onClick={()=>onSelectOption(sugg.title)}
                        className='flex items-center gap-2 rounded-xl border p-3 cursor-pointer hover:border-primary transition hover:text-primary'>
                            {sugg.icon}
                            <h2 className='text-lg'>{sugg.title}</h2>
                        </div>
                    ))}
                </div>
    </div>
  )
}

export default EmptyBoxState