import React from 'react'
import Mypic from "../assets/mypic.png"

const Back = () => {
  return (
    <div className=' h-[88vh] w-[90vh]  absolute right-[350px] top-[70px] overflow-hidden '> 
       <img className='h-full w-full object-cover ' src={Mypic} alt="" />
    </div>
  )
}

export default Back