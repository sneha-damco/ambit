import SVGPropType from './type';

function Close(props: SVGPropType) {
  return (
    <svg width='24' height='24' viewBox='0 0 24 24' className={props?.className} xmlns='http://www.w3.org/2000/svg'>
      <g opacity='0.7'>
        <path
          d='M3 10.5V2.5H11V10.5H3ZM3 20.5V12.5H11V20.5H3ZM13 10.5V2.5H21V10.5H13ZM13 20.5V12.5H21V20.5H13ZM5 8.5H9V4.5H5V8.5ZM15 8.5H19V4.5H15V8.5ZM15 18.5H19V14.5H15V18.5ZM5 18.5H9V14.5H5V18.5Z'
          fill='inherit'
        />
      </g>
    </svg>
  );
}

export default Close;
