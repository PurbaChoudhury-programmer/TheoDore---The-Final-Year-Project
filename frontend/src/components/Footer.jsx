import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        {/*------------Left Side---------------- */}

        <div>
           <img className='mb-5 w-40' src={assets.logo} alt=""/>
           <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias itaque rem aut temporibus laborum voluptatem nisi dolore quod, provident porro aliquam quibusdam, laudantium error facere quas officia accusamus voluptates id inventore accusantium incidunt iure harum nihil! Ut quos necessitatibus illum quo optio. Veritatis autem, quasi optio in aliquam iure similique!</p>
        </div>

         {/*-------------Center Side---------------- */}

         <div>
           <p className='text-xl font-medium mb-5'>COMPANY</p>
           <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About Us</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
           </ul>
         </div>

          {/*-------------Center Side---------------- */}

          <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>+1-212-456-7890</li>
                <li>purbachoudhury07@gmail.com</li>
            </ul>
         </div>
      </div>

          {/*-------------Copyright Text---------------- */}
     <div>
      <hr/>
      <p className='py-5 text-sm text-center'>Copyright 2025@ TheoDore - All Right Reserved.</p>
     </div>
    </div>
  )
}

export default Footer
