import React from 'react'
import {Link} from 'react-router';

function Nav({openModal}) {



  return (
    <div className = "flex flex-row justify-between bg-white/5 p-3"> 
        <div className = "flex flex-row justify-start">
            <Link to = '/'className = "mr-3"><i className="fa-solid fa-list-ol"></i></Link>
            <Link to = '/About' className = "mr-3">About</Link>
            <Link to = 'Contactus' className = "mr-3">Contact Us</Link>
        </div>
        <div className = "flex flex-row">
            <Link className = "mr-3">Sign Up</Link>
            <button className = "mr-3" onClick = {openModal}>Sign In</button>
        </div>
    </div>
  )
}

export default Nav