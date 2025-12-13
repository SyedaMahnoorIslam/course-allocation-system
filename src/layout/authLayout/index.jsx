import React from 'react'
import { Main, LeftDiv } from './style.js';
import Sidebar from '../../components/sidebar/index.jsx';
import backgroundImage from '../../assets/images/Abstract hexagon background , Technology polygonal concept.jpeg'

const AuthLayout = ({ children }) => {
  return (
    <Main>
      <img src={backgroundImage}/>
      <div>
        {children}
      </div>
    </Main>
  )
}

export default AuthLayout
