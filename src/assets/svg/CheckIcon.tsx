import SVGPropType from "./type";

function CheckIcon(props: SVGPropType) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      className={props?.className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.00011 13.6133L1.86011 9.4733L3.74677 7.58663L6.00011 9.84663L12.5868 3.2533L14.4734 5.13996L6.00011 13.6133Z"
        fill="inherit"
      />
    </svg>
  );
}

export default CheckIcon;
