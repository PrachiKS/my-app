
import React from 'react';
import './App.css';
import Header from "./Components/Header";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";

function App(){

  return(
    <React.Fragment>

      <Header />

      <Home />

      <About />

      <Contact />

    </React.Fragment>
  );
}


export default App;