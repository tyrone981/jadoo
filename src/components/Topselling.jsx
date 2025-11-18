import React from 'react'
import { RiSendPlaneLine } from "react-icons/ri";


const Topselling = () => {
  return (
    <div className="py-20">

       <div  className="flex flex-col gap-5">
        <h2 className="text-gray-500 font-bold text-center"> Top selling</h2>
        <h1 className="text-4xl font-bold mx-auto text-blue-950 text-center ">Top Destinations</h1>

      </div>

        <div className="grid grid-cols-3 gap-10 py-20 px-10">

            <div className='flex flex-col gap-4 w-[300px] mx-auto bg-gray-100 shadow-2xl rounded-lg'> 
            <div className="relative rounded-lg overflow-hidden hover:scale-105 transition-all duration-300">
                <img src="https://img.freepik.com/photos-gratuite/beau-cliche-du-celebre-amphitheatre-du-colisee-romain-sous-ciel-couper-souffle-au-lever-du-soleil_181624-6998.jpg?semt=ais_incoming&w=740&q=80" alt="ROME,Italy" className="w-full h-64 object-cover"/>
            </div>
           <div className='flex flex-col gap-3 p-3'>
            <ul className="flex justify-between">
                <li className="font-bold text-gray-500">Rome,Italy</li>
                <li className="font-bold text-gray-500">$5,42k</li>

            </ul>
            <ul className='flex gap-2'>
                <RiSendPlaneLine className='size-5'/>
                <li className='font-bold text-gray-500'>10 days trip</li>
                </ul>
           </div>
            </div>
                 <div className='flex flex-col gap-4 w-[300px] mx-auto bg-gray-100 shadow-2xl rounded-lg'> 
            <div className="relative rounded-lg overflow-hidden hover:scale-105 transition-all duration-300">
                <img src="https://static.toiimg.com/thumb/msid-112313239,width-1070,height-580,resizemode-75/112313239,pt-32,y_pad-40/112313239.jpg" alt="London,England" className="w-full h-64 object-cover"/>
            </div>
           <div className='flex flex-col gap-3 p-3'>
            <ul className="flex justify-between">
                <li className="font-bold text-gray-500">London,UK</li>
                <li className="font-bold text-gray-500">$4,2k</li>

            </ul>
            <ul className='flex gap-2'>
                <RiSendPlaneLine className='size-5'/>
                <li className='font-bold text-gray-500'>12 days trip</li>
                </ul>
           </div>
            </div>
                 <div className='flex flex-col gap-4 w-[300px] mx-auto bg-gray-100 shadow-2xl rounded-lg'> 
            <div className="relative rounded-lg overflow-hidden hover:scale-105 transition-all duration-300">
                <img src="https://www.travelandleisure.com/thmb/DQHMwsPSBMw4B7e7tsrs0JTOiRk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/hallstadt-austria-c0a86b0188524c42826ac96987b03f58.jpg" alt="Full Europe" className="w-full h-64 object-cover"/>
            </div>
           <div className='flex flex-col gap-3 p-3'>
            <ul className="flex justify-between">
                <li className="font-bold text-gray-500">Full Europe</li>
                <li className="font-bold text-gray-500">$15k</li>

            </ul>
            <ul className='flex gap-2'>
                <RiSendPlaneLine className='size-5'/>
                <li className='font-bold text-gray-500'>28 days trip</li>
                </ul>
           </div>
            </div>

           </div>





       </div>
    
  )
}

export default Topselling
