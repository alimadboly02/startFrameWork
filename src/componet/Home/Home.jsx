import React from 'react'
import { useState } from 'react'
import  profile from '../../assets/profile.svg'
import style from './home.module.css'

export default function Home() {
    const [Num, setNum] = useState(66);
    

  return (
    <>
   <div className=' active-color vh-100 d-flex justify-content-center align-items-center '>
      <div className='container py-5  text-center text-white d-flex justify-content-center align-items-center'>
  <div>
    <img  className='img-fluid my-5' width={250} src={profile} alt="" />
    <h2 className=' h1 fw-bolder text-uppercase py-3'>start Framework</h2>
    <div className="text-white d-flex justify-content-center align-items-center  ">
      <div className={`${style.line} me-2`}></div>
      <i className="fa-solid fa-star" />
      <div className={`${style.line} ms-2`}></div>
    </div>
<p className='py-3'>

Graphic Artist - Web Designer - Illustrator</p>
  </div>
 
      </div>
   </div>
    
   
    </>
  )
}


