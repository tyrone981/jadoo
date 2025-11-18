import React from 'react'
import { GoLocation } from "react-icons/go";
import { MdPayment } from "react-icons/md";
import { IoMdCar } from "react-icons/io";
import { RiSendPlaneLine } from "react-icons/ri";
import { TbLeaf } from "react-icons/tb";
import { GiFoldedPaper } from "react-icons/gi";
import { FaBuilding } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";

const Bookings = () => {
  return (
    <section className="flex gap-5 justify-between items-center px-40">

        <section className="p-5">
        <h2 className="text-sm uppercase tracking-widest pb-4 font-bold text-gray-500">Easy and Fast </h2>
        <h1 className="text-4xl font-bold text-blue-950 mx-auto">Book Your Next Trip  In 3 Easy Steps </h1>

        <div className=" flex flex-col gap-10"> 

        <div className="mt-6 flex  items-center gap-4">
            
             <div className='h-[50px} w-[50px] bg-yellow-500  p-5'><GoLocation className='text-white'/> </div>
             <div> 
                <h3 className="text-xl font-bold text-blue-800">Choose Destination</h3>
                 <p className='font-bold text-gray-500'>Book Your Next Trip In 3 Easy Steps fast and relaible</p> 
             </div>
        </div>
             
               <div className="mt-6 flex  items-center gap-4"> 
             <div className='h-[50px} w-[50px] bg-orange-500  p-5'><MdPayment className='text-white'/> </div>
             <div> 
                <h3 className="text-xl font-bold text-blue-800">Choose Destination</h3>
                 <p className='font-bold text-gray-500'>Book Your Next Trip In 3 Easy Steps fast and relaible</p> 
             </div>
         </div>

          <div className="mt-6 flex  items-center gap-4"> 
             <div className='h-[50px} w-[50px] bg-green-900  p-5'><IoMdCar className='text-white'/> </div>
             <div> 
                <h3 className="text-xl font-bold text-blue-800">Choose Destination</h3>
                 <p className='font-bold text-gray-500'>Book Your Next Trip In 3 Easy Steps fast and relaible</p> 
             </div>
            </div>
             
            
        </div>

      </section>

        <section className="py-20">

        <div className='flex flex-col bg-gray-100 p-5 rounded-lg shadow-2xl'>

        <div className="relative rounded-lg overflow-hidden hover:scale-105 transition-all duration-300">
        <img src="/grecee.jpeg" alt="Booking" className="w-90 h-50  rounded-lg " />   
        </div>
        
       <div className="py-5">
          <h3 className='font-bold text-black py-2'>Trip To Greece</h3>
           <p className='font-bold text-gray-500'>14-29 June | By Robbin Ja</p>
           <ul className='flex gap-5 py-5'>
            <TbLeaf className='size-5 text-gray-400'/>
            <GiFoldedPaper className='size-5 text-gray-400'/>
            <RiSendPlaneLine className='size-5 text-gray-400'/>
            
           </ul>
           <div className='flex justify-between'>
            <ul className='flex gap-2'> 
            <FaBuilding className='size-5 text-gray-400'/>
            <li className='font-bold text-gray-400'>24 People Going</li>
            </ul>
            
            <ul className=''>
            <FaRegHeart className='size-5 text-gray-400'/>
            </ul>
           </div>
       </div>

        </div>
        <div className=''>

        </div>


      </section>
    

      
    </section>
  )
}

export default Bookings
