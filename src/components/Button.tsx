import { CircularProgress } from '@mui/material';
type ButtonPropTypes = {
  onClick: any;
  title: string;
  startIcon?: any;
  endIcon?: any;
  className?: string;
  disabled?: boolean;
  iconCss?: string;
  iconProps?: any;
  isLoading?: boolean;
  type?: 'primary' | 'secondary';
};

function Button({
  onClick,
  title,
  startIcon: StartIcon,
  endIcon: EndIcon,
  className = '',
  disabled = false,
  iconCss = '',
  iconProps,
  isLoading = false,
  type = 'primary',
}: ButtonPropTypes) {
  const justifyCss = StartIcon || EndIcon ? 'justify-between' : 'justify-center';
  if (type === 'secondary') {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`h-10 min-w-28 bg-btnSecondaryBg hover:bg-btnSecondaryHoverBg border-btnPrimaryBorder border-1 text-btnPrimaryTextColor duration-500 transition ease-out disabled:bg-black disabled:border-0 disabled:opacity-40 disabled:text-white text-16 font-600 leading-6 rounded-4 py-8 px-14 flex items-center ${justifyCss} rounded-2 ${className} disabled:cursor-not-allowed`}
      >
        {StartIcon && !isLoading && <StartIcon className={iconCss} {...iconProps} />}
        <span className={`${StartIcon && 'ml-3'} ${EndIcon && 'mr-3'}`}>{title}</span>
        {EndIcon && !isLoading && <EndIcon className={iconCss} {...iconProps} />}
        {isLoading && <CircularProgress className='ml-2' size={25} />}
      </button>
    );
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`h-10 min-w-28 bg-btnPrimaryBg hover:bg-btnPrimaryHoverBg disabled:bg-black disabled:opacity-40 text-white duration-500 transition ease-out text-16 font-600 leading-6 rounded-4 py-8 px-14 flex items-center ${justifyCss} rounded-2 ${className} disabled:cursor-not-allowed`}
    >
      {StartIcon && !isLoading && <StartIcon className={iconCss} {...iconProps} />}
      <span className={`${StartIcon && 'ml-3'} ${EndIcon && 'mr-3'}`}>{title}</span>
      {EndIcon && !isLoading && <EndIcon className={iconCss} {...iconProps} />}
      {isLoading && <CircularProgress className='ml-2' size={25} />}
    </button>
  );
}

export default Button;
