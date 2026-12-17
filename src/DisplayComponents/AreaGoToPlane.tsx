//import { useState } from 'react'
import { Box} from '@mui/system';


interface GoToPlane {

    planeContents: string;
}





function AreaGotToPlane({planeContents}: GoToPlane) {
  return (
    <>
    <Box
    sx={{position: 'absolute', left:'500px', top:'500px'}}>
      {planeContents}
    </Box>
    </>
  );
}

export default AreaGotToPlane


