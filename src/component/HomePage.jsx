import React, { useState } from 'react'
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import { FaWater } from "react-icons/fa";
import { LuWind } from "react-icons/lu";

import image from '../assets/593-5932271_icon-weather-png-free-sun-clip-art-png.png'
import Weatherbox from './Weatherbox';
const HomePage = () => { 
    const userCity = JSON.parse(localStorage.getItem('country')) || null
    const [City, setCity] = useState('london')
    const [Data, setData] = useState(userCity)
    // keep the initial state as null cause weather api gives you a object not an array
    // Weather API object deta hai, array nahi.
    
    
  return (
    <div className='h-screen flex justify-center items-center bg-black'>
         <Weatherbox setData ={setData} setCity = {setCity} City = {City} Data = {Data}/>
    </div>
  )
}

export default HomePage