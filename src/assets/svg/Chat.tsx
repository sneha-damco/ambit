import SVGPropType from './type';

function Close(props: SVGPropType) {
  return (
    <svg width='24' height='24' viewBox='0 0 24 24' className={props?.className} xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M5.75 13.875H17.75V11.875H5.75V13.875ZM5.75 10.875H17.75V8.875H5.75V10.875ZM5.75 7.875H17.75V5.875H5.75V7.875ZM3.75 17.875C3.2 17.875 2.72917 17.6792 2.3375 17.2875C1.94583 16.8958 1.75 16.425 1.75 15.875V3.875C1.75 3.325 1.94583 2.85417 2.3375 2.4625C2.72917 2.07083 3.2 1.875 3.75 1.875H19.75C20.3 1.875 20.7708 2.07083 21.1625 2.4625C21.5542 2.85417 21.75 3.325 21.75 3.875V21.875L17.75 17.875H3.75Z'
        fill='inherit'
      />
    </svg>
  );
}

export default Close;
