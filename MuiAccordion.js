import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function MuiAccordion() {
  return (
    <div>
        <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"#f96f5d", padding:"15px"}}>Accordion</h2>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>What is React?</Typography>
        </AccordionSummary>

        <AccordionDetails>
          <Typography>
            React is a JavaScript library for building UI.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}

export default MuiAccordion;
