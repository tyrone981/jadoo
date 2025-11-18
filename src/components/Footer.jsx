import React from 'react'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import { PiAppStoreLogo, PiGooglePlayLogo } from 'react-icons/pi'

const Footer = () => {
  return (
    <footer className="bg-white py-16 px-6 md:px-40 text-gray-600 border-t border-gray-200">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Jadoo.</h1>
          <p>Book your trip in minutes, get full control for much longer.</p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Company</h3>
          <ul className="space-y-2">
            <li>About</li>
            <li>Careers</li>
            <li>Mobile</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <ul className="space-y-2">
            <li>Help / FAQ</li>
            <li>Press</li>
            <li>Affiliates</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">More</h3>
          <ul className="space-y-2">
            <li>Airline fees</li>
            <li>Airline</li>
            <li>Low fare tips</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-gray-500">All rights reserved @jadoo.co</p>
        <div className="flex items-center gap-5">
          <FaFacebookF className="text-gray-400 hover:text-orange-600 cursor-pointer transition" />
          <FaInstagram className="text-gray-400 hover:text-orange-600 cursor-pointer transition" />
          <span className="text-xs text-gray-500">Discover our app</span>
          <PiGooglePlayLogo className="text-xl text-gray-700 hover:text-orange-600 cursor-pointer transition" />
          <PiAppStoreLogo className="text-xl text-gray-700 hover:text-orange-600 cursor-pointer transition" />
        </div>
      </div>
    </footer>
  )
}

export default Footer
