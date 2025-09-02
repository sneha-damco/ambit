import SVGPropType from "./type";

function UpDownArrowIcon(props: SVGPropType) {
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
        d="M9.16672 3L5.16672 7H8.16672V14H10.1667V7H13.1667M16.1667 17V10H14.1667V17H11.1667L15.1667 21L19.1667 17H16.1667Z"
        fill="inherit"
      />
    </svg>
  );
}

export default UpDownArrowIcon;
