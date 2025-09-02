import SVGPropType from "./type";

function RunWhiteIcon(props: SVGPropType) {
  return (
    <svg
      width="21"
      height="18"
      viewBox="0 0 21 18"
      xmlns="http://www.w3.org/2000/svg"
      className={props?.className}
    >
      <path d="M0 18L21 9L0 0V7L15 9L0 11V18Z" fill="inherit" />
    </svg>
  );
}

export default RunWhiteIcon;
