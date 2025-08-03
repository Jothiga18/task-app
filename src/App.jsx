import React from 'react'
import Nav from './components/Nav'
import Button from './components/Button'
import Header from './components/Header'
import About from './components/About'
import Modal from './components/Modal'
import Signin from './components/Signin'
import Input from './components/Input'
import {useState} from 'react'
import { BrowserRouter , Routes , Route } from 'react-router'

function App() {

  const[showModal,setshowModal] = useState(false);
  const[showSign,setshowSign] = useState(false)

  return (
    <div className = "bg-gradient-to-br from-sky-900 via-slate-900 to-black bg-cover h-screen text-white">
      
      <BrowserRouter>
      <Nav openModal = {()=>setshowModal(true)}/>
      <Routes>
        <Route path = '/' element = {<Header  openModal = {()=>setshowModal(true)}/>}></Route>
        <Route path = '/About' element = {<About/>}></Route>
        <Route path = '/Input' element = {<Input />}></Route>
      </Routes>
      {showModal && <Modal  openSign = {()=>setshowSign(true)} closeModal = {()=>setshowModal(false)}/>}
      {showSign && <Signin closeSignin = {()=>setshowSign(false)}/>} 
      </BrowserRouter>
    </div>
  )
}

export default App