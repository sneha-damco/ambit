import { FormHelperText, InputAdornment, InputProps, OutlinedInput } from '@mui/material';
import './inputStyles.css';
import { SearchIcon, SendIcon } from '../../assets/svg';
import { forwardRef } from 'react';

const InputV1 = forwardRef<HTMLInputElement, InputProps & {
  errorText?: string;
  handleSubmitQuery?: (query: string) => void;
}>((props, ref) => {
  const { className, value, onChange, type, placeholder, disabled, onKeyDown, handleSubmitQuery } = props;
  return (
    <div className='inputv1 w-full'>
      <OutlinedInput
      inputRef={ref}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        onKeyDown={onKeyDown}
        startAdornment={
          type === 'search' && (
            <InputAdornment position='start'>
              <div className='border-r-1 border-gray-300 px-6'>
                <SearchIcon />
              </div>
            </InputAdornment>
          )
        }
        endAdornment={
          type === 'queryInput' && (
            <InputAdornment position='end'>
              <div
                onClick={() => handleSubmitQuery?.(value + '')}
                className={`${
                  !value && 'pointer-events-none'
                } p-6 hover:bg-btnSecondaryHoverBg cursor-pointer hover:border-1 hover:border-btnSecondaryHoverBorder`}
              >
                <SendIcon />
              </div>
            </InputAdornment>
          )
        }
        sx={{
          border: '1px solid #A39B9B',
          outline: 'none !important',
          ':hover': {
            outline: 'none !important',
          },
          '&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'transparent',
            boxShadow: 'none',
          },
        }}
        className={`w-full h-[41px] bg-white text-sm placeholder:text-sm ${className} !pr-4 !pl-10`}
      />
      {props?.error && <FormHelperText error={props?.error}>{props?.errorText}</FormHelperText>}
    </div>
  );
})

export default InputV1;
