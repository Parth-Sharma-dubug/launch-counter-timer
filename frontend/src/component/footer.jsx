/* eslint-disable no-unused-vars */
import React from 'react'
import '../App.css'
import insta from '../assets/icon-instagram.svg'
import facebook from '../assets/icon-facebook.svg'
import pinterest from '../assets/icon-pinterest.svg'


function Footer() {
  return (
    <div className='footer'>
      <img src={insta} />
      <img src={facebook} />
      <img src={pinterest} />

    </div>
  )
}


export default Footer
