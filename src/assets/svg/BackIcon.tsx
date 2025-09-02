import SVGPropType from "./type";

function BackIcon(props: SVGPropType) {
  return (
    <svg
      width="26"
      height="24"
      viewBox="0 0 26 24"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className}
    >
      <path
        d="M5.78949 13L10 17L8.52633 18.42L1.76843 12L8.52633 5.57999L10 6.99999L5.78949 11H22.6316V13H5.78949ZM22.6316 5.99999V7.99999H12.1053V5.99999H22.6316ZM22.6316 16V18H12.1053V16H22.6316Z"
        fill="inherit"
      />
    </svg>
  );
}

export default BackIcon;
