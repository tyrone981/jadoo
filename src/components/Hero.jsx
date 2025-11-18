import React from 'react';

const Hero = () => {
  return (
    <section className='flex gap-5 justify-between items-center'>
    <section className=" py-20 ">
      <h2 className="text-sm uppercase tracking-widest pb-4 font-bold text-red-500">Best Destinations Around the World</h2>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-heading max-w-2xl mx-auto lg:mx-0 text-blue-950">Travel, enjoy and live a new and full life</h1>
      <p className="mt-4 max-w-xl mx-auto">
        Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the. 
      </p>
      <div className="mt-6 flex justify-center gap-4">
        <button className="bg-yellow-500 text-white px-6 py-2 rounded">Find out more</button>
        <button className="border border-orange-500 px-6 py-2 rounded">Play Demo</button>
      </div>
    </section>

    <section className="flex justify-center items-center mt-10 h-96 w-full max-w-md">
      <img src="/girl.jpg" alt="Hero" className="w-full  rounded-lg " />  
    </section>
     
    </section>
  );
};

export default Hero;

