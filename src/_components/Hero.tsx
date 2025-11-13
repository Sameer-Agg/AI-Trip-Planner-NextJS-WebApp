'use client'
import React from 'react'
import { Textarea } from "@/components/ui/textarea"
import { Button } from '@/components/ui/button'
import { ArrowBigDown, ArrowDown, Globe2, Landmark, Plane, Send } from 'lucide-react'
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation';

export const Suggestions = [
    {
        title:"Create New Trip",
        icon:<Globe2 className='text-blue-400 h-5 w-5'/>
    },{
        title:"Inspire Me where to go ",
        icon:<Plane className='text-green-500 h-5 w-5'/>
    },{
        title:"Discover Hidden Gems",
        icon:<Landmark className='text-orange-400 h-5 w-5'/>
    },{
        title:"Adventure Destination",
        icon:<Globe2 className='text-yellow-500 h-5 w-5'/>
    }
]
const Hero = () => {

    const {user} = useUser();
    const router = useRouter();

    const onsend = ()=>{
        if(!user) {
            router.push('/sign-in');
            return;
        };

        //navigate to new trip page
        router.push('/create-new-trip');
    }

  return (
    <div className='mt-24 flex w-full justify-center '>
        {/* {content} */}

        <div className='max-w-3xl w-full text-center space-y-6  '>
            <h1 className='text-xl md:text-5xl font-bold '>Hey, I'm Your Personal <span className='text-primary'>Trip Planner</span></h1>
            <p className='text-lg'>Tell Me What You Want , and I'll Handle The Rest: Flights, Hotels, Trip Planning all in Seconds </p>
        {/* {input box} */}
            <div>
                <div className='border rounded-2xl p-4 relative'>
                    <Textarea placeholder='Create a trip for Parise from New York'
                    className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none'/>

                    <Button size={'icon'} className='absolute bottom-5 right-6' onClick={()=>onsend()}>
                        <Send className='h-4 w-4 '/>
                    </Button>
                </div>
            </div>
        {/* {Suggestion List} */}
        <div className='flex gap-5'>
            {Suggestions.map((sugg,key)=>(
                <div key={key} className='flex items-center gap-2 rounded-full p-2 cursor-pointer hover:bg-muted transition'>
                    {sugg.icon}
                    <h2 className='text-sm'>{sugg.title}</h2>
                </div>
            ))}
        </div>
    

        {/* {Video} */}
            <div className='flex flex-col justify-center items-center'>

                <h2 className='my-7 mt-14 flex gap-2 text-center'>Not Sure where to Start <strong>See how it works </strong> <ArrowDown/></h2>
            <HeroVideoDialog
  className="block dark:hidden mb-10"
  animationStyle="from-center"
  videoSrc="https://www.example.com/dummy-video"
  thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
  thumbnailAlt="Dummy Video Thumbnail"
/>
  </div>
        </div>

        
    </div>
  )
}

export default Hero