import SVGPropType from "./type";

function CheckedIcon(props: SVGPropType) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="25"
      height="24"
      viewBox="0 0 25 24"
      className={props?.className}
    >
      <path
        d="M12.25 2C6.75 2 2.25 6.5 2.25 12C2.25 17.5 6.75 22 12.25 22C17.75 22 22.25 17.5 22.25 12C22.25 6.5 17.75 2 12.25 2ZM10.25 17L5.25 12L6.66 10.59L10.25 14.17L17.84 6.58L19.25 8L10.25 17Z"
        fill="inherit"
      />
    </svg>
  );
}

export default CheckedIcon;
