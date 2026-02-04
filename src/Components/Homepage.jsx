import React from 'react'
import "./Homepage.css"
import { useNavigate } from "react-router-dom";
function Homepage() {
    const navigate = useNavigate();
  return (
    <div className='w-screen h-screen overflow-hidden flex flex-col items-center justify-center' id="home">
        <div className="flex">
        <img
          className="w-30 h-30"
          src="https://img.icons8.com/?size=100&id=YyEbAVyRYrMX&format=png&color=FFD700"
          alt=""
        />
        <h1
          className="pl-2 text-[5rem] pt-4 text-[rgb(255,223,44)] font-extrabold"
          id="name"
        >
          Tripp<span className="text-white">ify</span>
        </h1>
     
      </div>
      <button className='w-100 mt-20 rounded-4xl border-3 text-white text-2xl border-[rgb(255,223,44)] font-extrabold  h-15 ' onClick={() => navigate("/main")}>Get Started</button>
      <p className='text-[rgb(255,223,44)] w-screen relative top-66 ml-5 font-extralight text-[0.8rem]'>© All rights reserved and developed by Surya S.</p>
    </div>
  )
}

export default Homepage 