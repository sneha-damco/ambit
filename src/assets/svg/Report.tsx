import SVGPropType from './type';

function Report(props: SVGPropType) {
  return (
    <svg width='24' height='24' viewBox='0 0 24 24' className={props?.className} xmlns='http://www.w3.org/2000/svg'>
      <g opacity='0.7'>
        <path
          d='M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM18 20H6V4H13V9H18V20ZM9 13V19H7V13H9ZM15 15V19H17V15H15ZM11 11V19H13V11H11Z'
          fill='#1C1B1F'
        />
      </g>
    </svg>
  );
}

export default Report;
