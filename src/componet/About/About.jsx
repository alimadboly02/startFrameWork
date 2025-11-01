import React from 'react'
import style from './about.module.css'

export default function About() {
  return (
   <>
   <div className='active-color vh-100 d-flex justify-content-center align-items-center'>
    <div className='container py-5  text-center text-white'>
   <div className='py-5'>
        <h1 className='h1 fw-bolder fs-1 p-3 text-uppercase'>about component</h1>
        <div className="text-white d-flex justify-content-center align-items-center  ">
              <div className={`${style.line} me-2`}></div>
              <i className="fa-solid fa-star" />
              <div className={`${style.line} ms-2`} />
            </div>
            <div className="row text-center text-white py-5">
                <div className="col-md-6">
                    <p>
                        Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                    </p>
                </div>
                <div className="col-md-6">
                    <p>
                        Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                    </p>
                </div>
            </div>
   </div>
    </div>
   </div>
   </>
  )
}
