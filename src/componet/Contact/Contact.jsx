import React from 'react';
import style from"./component.module.css"

const Contact = () => {
    return (
        <>
        <div className='container py-5'>
            <div className='py-5'>
                 <div>
                 <h1 className='py-3 text-center fw-bold'>Contact Section</h1>
                 <div className=" d-flex justify-content-center align-items-center  ">
                                  <div className={`line me-2`}></div>
                                  <i className="fa-solid fa-star" />
                                  <div className={`line ms-2`} />
                                </div>
                 </div>
                
                     <form className=' w-50 m-auto py-4 text-dark-emphasis'>
                      <label htmlFor="userName" className="position-relative top-0 __top">userName : </label>
                      <input  id="userName" type="text" placeholder="userName" name="userName" className="form-control border-0 border-bottom py-3 position-relative ng-valid ng-touched ng-dirty" />

                        <label htmlFor="userAge" className="position-relative top-0 __top"> userAge : </label>
                      <input  id="userAge" type="text" placeholder="userAge" name="userAge" className="form-control border-0 border-bottom py-3 position-relative ng-valid ng-touched ng-dirty" />

                        <label htmlFor="userEmail" className="position-relative top-0 __top">userEmail : </label>
                      <input  id="userEmail" type="text" placeholder="userEmail" name="userEmail" className="form-control border-0 border-bottom py-3 position-relative ng-valid ng-touched ng-dirty" />
                        <label htmlFor="userPassword" className="position-relative top-0 __top">userPassword : </label>
                      <input  id="userPassword" type="text" placeholder="userPassword" name="userPassword" className="form-control border-0 border-bottom py-3 position-relative ng-valid ng-touched ng-dirty" />

                        <button _ className="btn mt-4 text-white text-start " style={{backgroundColor: '#1abc9c'}}> send Message </button>

                     </form>
                 




            </div>

        </div>
            
        </>
    );
}

export default Contact;
