import SVGPropType from './type';

function Send(props: SVGPropType) {
  return (
    <svg width='24' height='25' viewBox='0 0 24 25' className={props?.className} xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M3 20.1813V4.18134L22 12.1813L3 20.1813ZM5 17.1813L16.85 12.1813L5 7.18134V10.6813L11 12.1813L5 13.6813V17.1813Z'
        fill='inherit'
      />
    </svg>
  );
}

export default Send;
