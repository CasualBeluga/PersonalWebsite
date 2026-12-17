//import { useState } from 'react'
//import {Box} from '@mui/system';
import AboutMeBoard from './AboutMeBoard/AboutMeBoard';
import './App.css';
import './DisplayComponents/AreaGoToPlane';
//import AreaGotToPlane from './DisplayComponents/AreaGoToPlane';
import BeachArea from './BeachArea.png';
import LinkButtons from './LinkButton'
//import { Link } from '@mui/material';
import ProfilePic from './profilepic.jpg'

function App() {



  return (
    <div
      style={{
        backgroundImage: `url(${BeachArea})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        width: '100%',
      }}
    >
     <div style={{position:'absolute', left:'50px', top:'20px'
     }}><AboutMeBoard></AboutMeBoard></div> 
    
    <div style={{position:'absolute', left:'50px', top:'100px'
     }}><LinkButtons></LinkButtons></div> 
    <div
      style={{position:'absolute', right:'100px', top:'20px'}}
    ><h1>Edward Welch</h1></div>
    <div
      style={{position:'absolute', left:'200px', top:'200px'}}
    ><h1>One fun fact about me is that I used to live in Kyrgyzstan</h1></div>

    <div
      style={{position:'absolute', left:'260px', top:'300px'}}
    ><img src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Flag_of_Kyrgyzstan.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original" alt="Flag of Kyrgyzstan" height="50%" width="50%"></img></div>

    <div
      style={{position:'absolute', right:'0px', top:'100px'}}
    ><img src={ProfilePic} alt="My profile pic, it is a picture of a beluga whale." height="50%" width="50%"></img></div>
    </div>
    
  )
}

export default App
