import React from "react";
import SVGPropType from "./type";

function MenuOpenIcon(props: SVGPropType) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      className={props?.className}
    >
      <circle cx="10" cy="10" r="9.5" fill="white" stroke="#D0E3FF" />
      <path
        d="M10.0001 12.9412L5.41523 7.64704L14.5849 7.64705L10.0001 12.9412Z"
        fill="#146FF8"
      />
    </svg>
  );
}

export default MenuOpenIcon;
