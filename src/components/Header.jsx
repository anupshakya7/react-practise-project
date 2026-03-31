import React from 'react'
import viteLogo from '../assets/vite.svg'
import { Link, NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <header className='flex justify-between py-4 px-4 md:px-8 shadow-md pb-10'>
      <img src={viteLogo} alt='viteLogo' />
      <ul className='flex gap-4'>
        <li>
          <NavLink className={({isActive}) => isActive && 'underline text-blue-700'} to='/'>Home</NavLink>
        </li>
        <li>
          <NavLink className={({isActive}) => isActive && 'underline text-blue-700'} to='/about'>About</NavLink>
        </li>
        <li>
          <NavLink className={({isActive}) => isActive && 'underline text-blue-700'} to='/contact'>Contact</NavLink>
        </li>
        <li>
          SignIn
        </li>
      </ul>
    </header>
  )
}

export default Header
