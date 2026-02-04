import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Style.css";

function Explore() {
    const [jap,setjap]=useState("")
    const [par,setpar]=useState("")
    const [mal,setmal]=useState("")
    const [viet,setviet]=useState("")
    const [dub,setdub]=useState("")
    const [newz,setnewz]=useState("")
  const navigate = useNavigate(); 
  return (
    <div className='bg-[rgb(28,28,28)] h-screen w-[100%] overflow-hidden'>
        <h1 className='text-[5rem] font-extralight tracking-tighter text-white z-30 relative bottom-5 leading-20 -rotate-5 pl-10 pb-15   ' id='demo1'>Popular <br /><span className='text-[rgb(255,223,44)]'>destinations</span></h1>
        <div className='grid w-[100%] grid-cols-2 grid-rows-3 gap-x-20'>
            <div className='w-110 group h-70 relative bottom-7 right-18 -rotate-2 ml-30' id='img1'>
                <div className='w-[100%] transition-all delay-150  h-0 group-hover:h-[100%] bg-[rgb(0,0,0,0.6)] '>
                    <button onClick={() =>{ navigate("/main") 
                        setjap("Japan")}} className='w-30 group-hover:opacity-100 opacity-0 text-white transition-all delay-200 relative top-30 left-40 h-10 border-2 border-[rgb(255,223,44)] rounded-3xl'>start planning</button>
                    <h1 className='font-bold opacity-0 h-0 hover:h-full transition-all delay-200 group-hover:opacity-100 group-hover:text-[rgb(255,223,44)]  text-center pt-35 text-[4rem]' id='demo1'>JAPAN</h1>
                </div>
            </div>
            <div className='w-65 h-90 relative group bottom-40 right-60 -rotate-2    mr-20' id='img2'>
                 <div className='w-[100%] transition-all delay-150  h-0 group-hover:h-[100%] bg-[rgb(0,0,0,0.6)] '>
                    <button onClick={() => {navigate("/main")
                        setpar("Paris")
                    }} className='w-30 group-hover:opacity-100 opacity-0 text-white transition-all delay-200 relative top-38 left-18 h-10 border-2 border-[rgb(255,223,44)] rounded-3xl'>start planning</button>
                    <h1 className='font-bold opacity-0 h-0 hover:h-full transition-all delay-200 group-hover:opacity-100 group-hover:text-[rgb(255,223,44)]  text-center pt-45 text-[4rem]' id='demo1'>PARIS</h1>
                </div>
            </div>
            <div className='w-70 h-90 group relative bottom-155 rotate-2  left-165   ml-40 mt-10  mr-20' id='img3'>
                 <div className='w-[100%] transition-all delay-150  h-0 group-hover:h-[100%] bg-[rgb(0,0,0,0.6)] '>
                    <button onClick={() =>{ navigate("/main")
                        setmal("Maldives")
                    }} className='w-30 group-hover:opacity-100 opacity-0 text-white transition-all delay-200 relative top-40 left-20 h-10 border-2 border-[rgb(255,223,44)] rounded-3xl'>start planning</button>
                    <h1 className='font-bold opacity-0 h-0 hover:h-full transition-all delay-200 group-hover:opacity-100 group-hover:text-[rgb(255,223,44)]  text-center pt-45 text-[3.8rem]' id='demo1'>MALDIVES</h1>
                </div>
            </div>
            <div className='w-78 h-100 bg-amber-300 relative bottom-159 left-80 rotate-1 ml-10 mt-10  mr-20 group' id='img4'>
                 <div className='w-[100%] transition-all delay-150  h-0 group-hover:h-[100%] bg-[rgb(0,0,0,0.6)] '>
                    <button onClick={() =>{ navigate("/main")
                        setviet("Vietnam")}
                    } className='w-30 group-hover:opacity-100 opacity-0 text-white transition-all delay-200 relative top-45 left-24 h-10 border-2 border-[rgb(255,223,44)] rounded-3xl'>start planning</button>
                    <h1 className='font-bold opacity-0 h-0 hover:h-full transition-all delay-200 group-hover:opacity-100 group-hover:text-[rgb(255,223,44)]  text-center pt-50 text-[4rem]' id='demo1'>VIETNAM</h1>
                </div>
            </div>
            <div className='w-140 h-75 group relative bottom-166 -rotate-4 left-30 ml-30 mt-10  mr-20' id='img5'>
                 <div className='w-[100%] transition-all delay-150  h-0 group-hover:h-[100%] bg-[rgb(0,0,0,0.6)] '>
                    <button onClick={() =>{ navigate("/main")
                        setdub("Dubai")}
                    } className='w-30 group-hover:opacity-100 opacity-0 text-white transition-all delay-200 relative top-30 left-55 h-10 border-2 border-[rgb(255,223,44)] rounded-3xl'>start planning</button>
                    <h1 className='font-bold opacity-0 h-0 hover:h-full transition-all delay-200 group-hover:opacity-100 group-hover:text-[rgb(255,223,44)]  text-center pt-33 text-[4rem]' id='demo1'>DUBAI</h1>
                </div>
            </div>
            <div className='w-110 h-70 bg-amber-300 group rotate-2 relative bottom-165 left-30 ml-0 mt-10  mr-20' id='img6'>
                 <div className='w-[100%] transition-all delay-150  h-0 group-hover:h-[100%] bg-[rgb(0,0,0,0.6)] '>
                    <button onClick={() =>{ navigate("/main")
                        setnewz("New Zealand")}
                    } className='w-30 group-hover:opacity-100 opacity-0 text-white transition-all delay-200 relative top-27 left-40 h-10 border-2 border-[rgb(255,223,44)] rounded-3xl'>start planning</button>
                    <h1 className='font-bold opacity-0 h-0 hover:h-full relative bottom-20 transition-all delay-200 group-hover:opacity-100 group-hover:text-[rgb(255,223,44)]  text-center pt-50 text-[4rem]' id='demo1'>NEW ZEALAND</h1>
                </div>
            </div>
           
        </div>
           <button className='text-white text-xl z-30 relative bottom-380 left-350' onClick={() => navigate("/main")}><u>back</u></button>
        
    </div>
  )
}

export default Explore