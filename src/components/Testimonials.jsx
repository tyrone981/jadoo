import React from 'react'

const Testimonials = () => {
  return (
    <>
      <section className="flex gap-5 justify-between items-center py-20 px-40">
        <div className="pb-6">
          <h2 className="text-sm uppercase tracking-widest py-5 font-bold text-gray-500">
            Testimony
          </h2>
          <h1 className="text-4xl font-bold text-blue-950 mx-auto">
            What People Say About Us
          </h1>
        </div>

        <div className="flex flex-col pr-2 pt-5">
          <article className="flex flex-col h-[200px] w-[600px] bg-gray-100 rounded-lg shadow-2xl hover:scale-105 transition-all duration-300 p-5">
            <h3 className="font-semibold text-gray-700 text-lg">
              “On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”
            </h3>
            <p className="mt-4 text-lg font-bold text-gray-700">Chris Thomas</p>
            <p className="text-sm text-gray-500">CEO Of Red Button</p>
          </article>
        </div>
      </section>

      <section className="py-20 px-40">
        <div className="flex justify-between items-center gap-10">
          <img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf9e2702befb6cd457_logo-avon.png" alt="Avon" />
          <img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938d05c891c4cf1ca713a_logo-jetstar.png" alt="Jetstar" />
          <img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf9f94ee62add0ce04_logo-expedia.png" alt="Expedia" />
          <img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf9ff2818825438ce4_logo-qantas.png" alt="Qantas" />
          <img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938d04df7bbb8e49a5f22_logo-alitalia.png" alt="Alitalia" />
        </div>
      </section>
    </>
  )
}

export default Testimonials

