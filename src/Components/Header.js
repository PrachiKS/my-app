import React from 'react';

const Header = (props) => {

    return (

        <nav className="header">

            <h1>{props.appName}</h1>

            <ul>

                <li><a href="#home">Home</a></li>

                <li><a href="#about">About</a></li>

                <li><a href="#contact">Contact</a></li>

            </ul>

        </nav>

    );

};

export default Header;