import React from 'react';
import { NavLink } from 'react-router-dom';

function Header(){
    return (
        <>
        <h1>Welcome to Shabcaan Month APP</h1>
        <ul>
            <li><NavLink to="/dashboard">Dashboard</NavLink></li>
            <li><NavLink to="/login">Login</NavLink></li>
            <li><NavLink to="/regiter">Register</NavLink></li>
        </ul>
        </>
    );

}
export default Header;