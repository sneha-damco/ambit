import SVGPropType from './type';

function Copy(props: SVGPropType) {
  return (
    <svg width='24' height='24' viewBox='0 0 24 24' className={props?.className} xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M9.8 16.8C9.36 16.8 8.98333 16.6433 8.67 16.33C8.35667 16.0167 8.2 15.64 8.2 15.2V5.6C8.2 5.16 8.35667 4.78333 8.67 4.47C8.98333 4.15667 9.36 4 9.8 4H17C17.44 4 17.8167 4.15667 18.13 4.47C18.4433 4.78333 18.6 5.16 18.6 5.6V15.2C18.6 15.64 18.4433 16.0167 18.13 16.33C17.8167 16.6433 17.44 16.8 17 16.8H9.8ZM9.8 15.2H17V5.6H9.8V15.2ZM6.6 20C6.16 20 5.78333 19.8433 5.47 19.53C5.15667 19.2167 5 18.84 5 18.4V7.2H6.6V18.4H15.4V20H6.6Z'
        fill='inherit'
      />
    </svg>
  );
}

export default Copy;
