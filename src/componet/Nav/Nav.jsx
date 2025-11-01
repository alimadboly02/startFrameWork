import React from 'react'
 import style from './nav.module.css'
import { Link, NavLink } from 'react-router-dom'
export default function Nav() {
  return (
    <>
<nav className="navbar navbar-expand-lg main-color py-3 fixed-top">
  <div className="container">
    <Link className="navbar-brand fs-2 fw-bold text-white text-uppercase" to={'/'}>Start Framework
</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 ">
        <li className="nav-item">
          <NavLink className="nav-link  text-white fs-6 fw-bold me-3" aria-current="page" to='/about'>About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white fs-6 fw-bold me-3" to='/profile'>portfolio</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white fs-6 fw-bold me-3" to='/contact'>Contact</NavLink>
        </li>
      
      
      </ul>
      
    </div>
  </div>
</nav>

    </>
  )
}
