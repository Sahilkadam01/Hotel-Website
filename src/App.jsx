import React from "react";
import Navbar from "./component/navbar/Navbar";
import Home from "../src/pages/Home/Home"




const App = () => {
  return (

    <>
    <Navbar/>
    
    <main>
      <Home/>
    
      {/* <section className="contact sec"><Contact/></section> */}
    </main>
    </>
  );
};

export default App;