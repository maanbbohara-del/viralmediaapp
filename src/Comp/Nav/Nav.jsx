import React from 'react'
import './nav.css';
import { Link } from 'react-router-dom';

function Nav() {
  return (
    <div>
        <ol>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/product'>Products</Link></li>
            <li><Link to='/influencers'>Influencers</Link></li>
            <li><Link to='/contact'>Contact Us</Link></li>
            <li><Link to='/about'>About Us</Link></li>
        </ol>
    </div>
  )
}

export default Nav