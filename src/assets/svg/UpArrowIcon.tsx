import SVGPropType from "./type";

function UpArrowIcon(props: SVGPropType) {
  return (
    <svg
      width="25"
      height="24"
      viewBox="0 0 25 24"
      xmlns="http://www.w3.org/2000/svg"
      className={props?.className}
      onClick={props?.onClick}
      style={{ cursor: 'pointer' }}
    >
      <path
        d="M9.16672 3L5.16672 7H8.16672V14H10.1667V7H13.1667L9.16672 3Z"
        fill="inherit"
      />
    </svg>
  );
}

export default UpArrowIcon; 