'use client'
import React from 'react'
import { Button } from "@/components/ui/button"
import Hero from '@/_components/Hero'
import {PopularCityList}  from '@/_components/PopularCityList'
const page = () => {
  return (
    <div>
      <Hero/>
      <PopularCityList/>
    </div>
  )
}

export default page