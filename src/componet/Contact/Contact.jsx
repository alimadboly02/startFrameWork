import React from 'react';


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
            <div>
              <div className="form-floating mb-3">
                <input type="text" className="form-control" id="floatingName" placeholder="Enter your name" />
                <label htmlFor="floatingName">User Name</label>
              </div>
              <div className="form-floating mb-3">
                <input type="tel" className="form-control" id="floatingPhone" placeholder="enter phone number" />
                <label htmlFor="floatingPhone">Phone number</label>
              </div>
              
              <div className="form-floating mb-3">
                <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
                <label htmlFor="floatingInput">Email address</label>
              </div>
              <div className="form-floating">
                <input type="password" className="form-control" id="floatingPassword" placeholder="Password" />
                <label htmlFor="floatingPassword">Password</label>
              </div>

            </div>

            <button _ className="btn mt-4 text-white text-start " style={{ backgroundColor: '#1abc9c' }}> send Message </button>

          </form>





        </div>

      </div>

    </>
  );
}

export default Contact;
