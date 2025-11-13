'use client'
import Header from '@/_components/Header';
import { useMutation } from 'convex/react';
import React, { useContext, useEffect, useState } from 'react'
import { api } from '../../convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from '../../context/UserDetailContext';
import { TripDetailContext, TripDetailContextType } from '../../context/TripDetailContext';
import { TripInfo } from './create-new-trip/_components/ChatBox';

const provider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {

  const CreateUser = useMutation(api.user.CreateNewUser);


  const [userDetails, setUserDetails] = useState<any>(null);
  const [tripDetails, setTripDetails] = useState<TripInfo | null>(null);

  const {user} = useUser();


  useEffect(()=>{
    user&&CreateNewUser();
  },[user])

  const CreateNewUser = async () =>{
    if(user) {
    // Save new user to database if not exists
    const result = await CreateUser({
      email:user?.primaryEmailAddress?.emailAddress ??'',
      imageUrl:user?.imageUrl ??'',
      name:user?.fullName ??''
   })
    setUserDetails(result);
  }
  }
  return (
    <UserDetailContext.Provider value={{userDetails,setUserDetails}}>
      <TripDetailContext.Provider value={{tripDetails,setTripDetails}}>


    <div>
        <Header />
        {children}
    </div>
      </TripDetailContext.Provider>
    </UserDetailContext.Provider>
  )
}

export default provider

export const useUserDetails = () =>{
  return useContext(UserDetailContext);
  
}

export const useTripDetails = ():TripDetailContextType|undefined =>{
  return useContext(TripDetailContext);
}