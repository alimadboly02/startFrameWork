import React from 'react';
import Nav from '../Nav/Nav';
import Footer from '../Footer/Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <>
        <Nav/>
        <Outlet></Outlet>
        <Footer/>
            
        </>
    );
}

export default Layout;
