//import { useState } from 'react'
import { Box} from '@mui/system';
import './AboutMeBoard.css'

interface InfoCardProps {

    cardContents: string;
}



function InfoCard({cardContents}: InfoCardProps) {
  return (
    <Box>
    <h1>{cardContents}</h1>
    </Box>
  );
}

export default InfoCard


