
'use client'
import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SignInButton, UserButton, useUser } from '@clerk/nextjs';
import { usePathname } from 'next/navigation';
const Header = () => {


  const {user} = useUser()

    const menuOptions = [{
    title: 'Home',
    path:'/'
    },
    {
    title: 'Pricing',
    path:'/pricing'
    },
    {
    title: 'Contact Us',
    path:'/contact-us'
    }];

    const path = usePathname();
    console.log(path);
  return (
    <div className='flex justify-between items-center p-4'>
        {/* logo */}
        <div className='flex gap-2 items-center'>
        <Image src="/logo.svg" alt="logo" width={30} height={30} />
        <h2 className='font-bold text-2xl'>AI Trip Planner</h2>
        </div>

        {/* options */}
        <div className='flex items-center gap-8 '>
            {menuOptions.map((option,key)=>(
                <Link href={option.path} key={key}>
                <h2 className='text-lg hover:text-primary hover:scale-105 transition-all'>{option.title}</h2>
                </Link>
            ))}
        </div>



        {/* Get started */}
        <div className='flex gap-5 items-center'>        
       {!user?<SignInButton mode='modal'>
          <Button >Get Started</Button>
        </SignInButton>:
       path !== '/create-new-trip' ? <Link href={'/create-new-trip'}>
        <Button>Plan New Trip</Button>
        </Link> : <Link href={'/my-trips'}>
        <Button>My Trips</Button>
        </Link>}
        <UserButton />
          </div>

    </div>
  )
}

export default Header