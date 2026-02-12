import { Breadcrumbs, Link, Typography } from '@mui/material';
import React from 'react';

function MuiBreadcrumbs() {
  return (
    <>
    <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"#f94144", padding:"15px"}}>Breadcrumbs</h2>
    <Breadcrumbs>
    <Link>
    MUI
    </Link>

    <Link>
    Core
    </Link>

    <Typography>Breadcrumbs</Typography>
    
    </Breadcrumbs>
    </>
  );
}
export default MuiBreadcrumbs;

