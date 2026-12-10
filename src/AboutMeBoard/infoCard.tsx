//import { useState } from 'react'
//import { Box} from '@mui/system';
import './AboutMeBoard.css'

interface InfoCardProps {

    cardContents: string;
}



function InfoCard({cardContents}: InfoCardProps) {
  return (
    <>
    <h1>{cardContents}</h1>
    </>
  );
}

export default InfoCard


