import React from 'react'
import { GrSatellite } from "react-icons/gr";
import { PiAirplaneTiltFill } from "react-icons/pi";

const Category = () => {
  return (
    <div className="flex flex-col gap-10 py-20">
       <div  className="flex flex-col gap-5">
        <h2 className="text-gray-500 font-bold text-center"> Category</h2>
        <h1 className="text-4xl font-bold mx-auto text-blue-950 text-center ">We Offer Best Services</h1>.

      </div>
      <div className="grid grid-cols-4  gap-10">

      <div className='flex flex-col justify-center items-center w-[300px] mx-auto text-center gap-4 hover:scale-105 transition-all duration-300'>
        <GrSatellite className='w-12 h-12'/>
        <h4 className='py-3 font-bold text-blue-900'>Calculated Weather</h4>
        <p className=' mx-auto text-blue-700 font-bold'>Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening.</p>
      </div>
      
      <div className='flex flex-col justify-center items-center w-[300px] mx-auto text-center gap-4 hover:scale-105 transition-all duration-300'>
        <PiAirplaneTiltFill className='w-12 h-12'/>
        <h4 className='py-3 font-bold text-blue-900'>Best Fligts</h4>
        <p className=' mx-auto text-blue-700 font-bold'>Engrossed listening .Park gate sell they west hard for the barton vanity itself is just Usa spacing Asap guys.</p>
      </div>
      
      <div className='flex flex-col justify-center items-center w-[300px] mx-auto text-center gap-4 hover:scale-105 transition-all duration-300'>
        <GrSatellite className='w-12 h-12'/>
        <h4 className='py-3 font-bold text-blue-900'>Local Events</h4>
        <p className=' mx-auto text-blue-700 font-bold'>Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening.</p>
      </div>
      
      <div className='flex flex-col justify-center items-center w-[300px] mx-auto text-center gap-4 hover:scale-105 transition-all duration-300'>
        <GrSatellite className='w-12 h-12'/>
        <h4 className='py-3 font-bold text-blue-900'>Customization</h4>
        <p className=' mx-auto text-blue-700 font-bold'>Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening.</p>
      </div>

      
      
      
      </div>
    </div>
  )
}

export default Category
