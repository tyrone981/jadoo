import React from 'react';
import { ModeToggle } from './ModeToggle';
import { ClerkButton} from './ClerkButton'


const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-8">
        <div> 
        <img src='https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf6b1c7ac24443ab5a_Jadoo-travel-logo.svg'/>
        </div>

        <div className='flex gap-20 justify-center items-center'>
      <ul className="flex gap-10 font-bold">
        <li>Destinations</li>
        <li>Hotels</li>
        <li>Flights</li>
        <li>Bookings</li>
      </ul>

      <div className="flex gap-4">

        <button>Login</button>
         <ClerkButton/> 
        <ModeToggle/>
                                                       
          
      </div>

      </div>
      
    </nav>
  );
};

export default Navbar;

