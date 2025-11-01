import React from 'react'
import style from "./footer.module.css"

export default function Footer() {
  return (
    <>
    <footer>
        <div className='pt-5 main-color'>
            <div className="container py-5">
                <div className="row g-4 text-center">
                    <div className="col-md-4 text-white">
                        <h2 className="mb-3">LOCATION</h2>
                        <p className='mb-3'>2215 John Daniel Drive</p>
                        <p className='mb-3'>Clark, MO 65243</p>
                    </div>
                     <div className="col-md-4 text-white ">
                    <h2>AROUND THE WEB</h2>
                    <div className='icon'>
                        <i className={`${style['border-icon']} fa-brands fa-facebook me-3` }></i>
                        <i className={`${style['border-icon']} fa-brands fa-twitter me-3`}></i>
                        <i className={`${style['border-icon']} fa-brands fa-linkedin-in me-3`}></i>
                        <i className={`${style['border-icon']} fa-brands fa-instagram me-3`}></i>
                        
                    </div>
                </div>
                <div className="col-md-4 text-white ">
                    <h2>ABOUT FREELANCER</h2>
                    <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                </div>
                </div>
            </div>
            
            <div>
               
            </div>
            <div className=' bg-dark py-3'>
                <div className='row'>
                    <div className='col-md-12'>
                        <p className='text-white text-center'>
                            &copy; 2025 All Rights Reserved
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    
    </>
  )
}
