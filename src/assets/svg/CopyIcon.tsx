import SVGPropType from "./type";

function CopyIcon(props: SVGPropType) {
  return (
    <svg
      width={props?.w ?? "32"}
      height={props?.h ?? "32"}
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className}
    >
      <path
        d="M23 25H12V11H23M23 9H12C11.4696 9 10.9609 9.21071 10.5858 9.58579C10.2107 9.96086 10 10.4696 10 11V25C10 25.5304 10.2107 26.0391 10.5858 26.4142C10.9609 26.7893 11.4696 27 12 27H23C23.5304 27 24.0391 26.7893 24.4142 26.4142C24.7893 26.0391 25 25.5304 25 25V11C25 10.4696 24.7893 9.96086 24.4142 9.58579C24.0391 9.21071 23.5304 9 23 9ZM20 5H8C7.46957 5 6.96086 5.21071 6.58579 5.58579C6.21071 5.96086 6 6.46957 6 7V21H8V7H20V5Z"
        fill="inherit"
      />
    </svg>
  );
}

export default CopyIcon;
