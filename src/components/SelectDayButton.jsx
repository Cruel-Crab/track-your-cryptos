import React from "react";
import { styled } from "@mui/material";

const Span = styled("span")(({ selected }) => ({
  border: "1px solid gold",
  borderRadius: 5,
  padding: 10,
  paddingLeft: 20,
  paddingRight: 20,
  cursor: "pointer",
  marginRight: 5,
  fontWeight: 500,
  backgroundColor: selected ? "gold" : "",
  color: selected ? "black" : "gold",
  fontFamily: "Montserrat",
  transition: "background 0.2s, color 0.2s",
  "&:hover": {
    backgroundColor: "gold",
    color: "black",
  },
  width: "fit-content",
}));

const SelectDayButton = ({ children, selected, ...rest }) => {
  return (
    <Span selected={selected} {...rest}>
      {children}
    </Span>
  );
};

export default SelectDayButton;
