import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
import { FaWhatsappSquare } from "react-icons/fa";



const Icon = () => {
  return (
    <div className='flex items-center text-4xl gap-5 mt-[26.5%] ml-16'>
        <FaFacebook />
        <FaInstagramSquare />
        <FaSquareTwitter />
        <FaWhatsappSquare />

    </div>
  )
}

export default Icon