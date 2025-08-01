import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div >
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt=""/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae modi rerum animi veritatis? Architecto ad, et sapiente voluptatibus dicta consequatur? Laudantium corporis eius sequi in aspernatur quod omnis, tempora ipsam.</p>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Assumenda, consequatur ipsum recusandae illum sequi nisi quos, et distinctio sunt quisquam commodi? Maiores tenetur nobis, quibusdam beatae, laboriosam error quaerat sint reiciendis ratione provident quia natus, quis corporis sunt nihil repellendus maxime! Sunt sit neque mollitia, perferendis dolores corrupti ducimus maiores?</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore, ipsa vero delectus in exercitationem labore voluptate facere suscipit odit blanditiis!</p>
        </div>
      </div>

      <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US ?</span></p>
      </div>

    <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer '>
           <b>24/7 Bed Availability :</b>
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
           
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer '>
          <b>Blood Bank :</b>
           <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
        </div>
           
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer '>
           <b>Medicine :</b>
           <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer '>
           <b>Ambulance :</b>
           <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
        </div>
        
       
      </div>

    </div>
  )
}

export default About
