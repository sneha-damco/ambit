import SVGPropType from "./type";

function InsertIcon(props: SVGPropType) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={props?.className}
    >
      <path
        d="M18 7V9H21.59L11.76 18.83L13.17 20.24L23 10.41V14H25V7M23 23H9V9H16V7H9C7.89 7 7 7.9 7 9V23C7 23.5304 7.21071 24.0391 7.58579 24.4142C7.96086 24.7893 8.46957 25 9 25H23C23.5304 25 24.0391 24.7893 24.4142 24.4142C24.7893 24.0391 25 23.5304 25 23V16H23V23Z"
        fill="inherit"
      />
    </svg>
  );
}

export default InsertIcon;
