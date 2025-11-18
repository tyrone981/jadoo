import React from 'react'
import { FaEnvelope } from 'react-icons/fa'


const Subscribe = () => {
  return (
     <section className="flex flex-col bg-linear-to-r from-purple-50 to-blue-50 py-24 px-2 min-h-2/3">

      <div className="text-center max-w-2xl mx-auto ">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
          Subscribe to get information, latest news and other interesting offers about Cobham
        </h2>

        <form className="flex items-center justify-center gap-4 max-w-xl mx-auto">
          <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-md w-full">
            <FaEnvelope className="text-gray-400 mr-2" />
            <input
              type="email"
              placeholder="Enter your email"
              className="outline-none w-full bg-transparent text-gray-700"
            />
          </div>
          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>



  )
}

export default Subscribe
