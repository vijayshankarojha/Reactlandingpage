import React from 'react'
import { IoMenu } from "react-icons/io5";


const Nav = () => {
  return (
    <div className=' pl-[6%] pt-5 flex items-center overflow-hidden' >
        <h1 className='text-2xl font-semibold'>Mnmist.</h1>
        <div className='flex items-center ml-[18%] gap-[105px] text-xl'> 
          <h4>HOME</h4>
          <h4>PRODUCTS</h4>
          <h4>STORE</h4>
          <h4>ABOUT US</h4>
        </div>
        <div className='ml-[18%] text-3xl'> 
          <IoMenu />

        </div>





    </div>
  )
}

export default Nav