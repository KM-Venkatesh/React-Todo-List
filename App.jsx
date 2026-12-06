import './App.css'
import React ,{useState} from "react";
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import  Content  from './components/Content.jsx'
import { createContext } from 'react'

export let UserContext=createContext()

function App() {

 let[user,setUser]=useState({uName:"venki",age:20,email:"kmvenki4@gmail.com"})

  
  // console.log(UserContext);
  
  return (
    <UserContext.Provider value={{user}}>
      <div className="app">
     <Header  />
     <Content/>
    <Footer />
    </div>

    </UserContext.Provider>
    
   
  )
}

export default App
