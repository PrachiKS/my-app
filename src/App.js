
import React from 'react';
import './App.css';
import Header from "./Components/Header";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";

function App(){
  const appName = "TravelGo";
  const welcomeMessage = "Welcome to My App";
  const aboutTitle = "About Us";
  const contactTitle = "Contact Us";

  return(
    <React.Fragment>
      <Header appName={appName} />
      <Home appName={appName} welcomeMessage={welcomeMessage} />
      <About aboutTitle={aboutTitle} />
      <Contact contactTitle={contactTitle} />
    </React.Fragment>
  );
}


export default App;