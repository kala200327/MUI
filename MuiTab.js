import React from "react";
import { Tabs, Tab, Box } from "@mui/material";

function MuiTab() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box>
    <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"#6f1d1b", padding:"15px"}}>Tab</h2>


      <Tabs value={value} onChange={handleChange}>
        <Tab label="Tab 1" />
        <Tab label="Tab 2" />
        <Tab label="Tab 3" />
      </Tabs>

      <Box sx={{ mt: 2 }}>
        {value === 0 && <div>Tab 1 Content</div>}
        {value === 1 && <div>Tab 2 Content</div>}
        {value === 2 && <div>Tab 3 Content</div>}
      </Box>
    </Box>
  );
}

export default MuiTab;
