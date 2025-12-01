 import React from "react";
 import  './App.css';
import Headers from "./components/Headers";
import Separation from "./components/Separation";
import Objectifs from "./components/Objectif";
import Competences from "./components/Competences";   
import Additionnal from "./components/Additionnal"; 


 function App() {

  return(
    <>
    <Headers/>
    <Separation/>
    <Objectifs/>
    <Separation/>
    <Competences/>
    <Separation/>
    <Additionnal/>
    
    
    </>
  );
 }

 export default App; 