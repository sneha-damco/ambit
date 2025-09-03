import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { bindActionCreators } from 'redux';
import { actionCreators } from '../../store';
import GradeLinkIcon from '../../assets/svg/GradeLinkIcon';
import login from '../../assets/images/background.png';
import OIP from '../../assets/images/OIP.webp';

import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { addToast, getUserDeatilsAction } from '../../store/action-creators';
import { damco } from '../../assets/images/index.img';
import './login.css';

interface InputV1Props extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  errorText?: string;
}

const InputV1: React.FC<InputV1Props> = ({
  type = 'text',
  id,
  name,
  value,
  onChange,
  placeholder,
  error,
  errorText,
  onKeyDown,
  className = '',
  ...rest
}) => {
  return (
    <div className='input-wrapper'>
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onKeyDown={onKeyDown}
        {...rest}
        className={`w-full h-[50px] bg-white border border-[#A39B9B] outline-none focus:outline-none hover:outline-none rounded-6 !pr-4 !pl-10 ${className} ${
          error ? 'border-red-500' : ''
        }`}
      />
      {error && <p className='text-red-500 text-xs mt-1'>{errorText}</p>}
    </div>
  );
};

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { content } = useSelector((s: any) => s?.content);
  const { loginUser } = bindActionCreators(actionCreators, dispatch);
  const [showPassword, setShowPassword] = useState(false);
  // const { user } = useSelector((state: any) => state.auth);

  const [creds, setCreds] = useState({
    username: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const [credsError, setCredsError] = useState({
    username: false,
    password: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const param: string = e.target.name;
    const value = e.target.value;
    if (value?.length === 0) {
      setCredsError({ ...credsError, [param]: true });
    } else {
      setCredsError({ ...credsError, [param]: false });
    }

    setCreds({ ...creds, [param]: value });
  };

  const validateLoginForm = () => {
    if (creds?.username === '' || creds?.password === '') {
      return true;
    }
    return false;
  };

  const handleLogin = async (e: any) => {
    setIsLoading(true);
    e.preventDefault();
    try {
      await loginUser({
        // login_id: creds?.username,
        username: creds?.username,
        password: creds?.password,
      });
      const msg = 'success_login';
      // dispatch(showSuccessToast(content[msg]));
      dispatch(
        addToast({
          severity: 'success',
          msg,
        })
      );
      // localStorage.setItem('username', creds?.username);
      dispatch(getUserDeatilsAction() as any);

      navigate('/');
    } catch (error: any) {
      const msg = error?.response?.data?.message ?? error?.message ?? error ?? content['error_something_went_wrong'];
      // dispatch(showErrorToast(msg));
      if (msg) {
        dispatch(
          addToast({
            severity: 'error',
            msg,
          })
        );
      }

      // alert(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      handleLogin(e);
    }
  };

  return (
    <div className='fixed inset-0 flex'>
      {/* Background image section */}
      <div
        className='h-screen w-screen bg-blue-100 bg-cover bg-center flex items-center justify-end'
        style={{ backgroundImage: `url(${OIP})` }}
      >
        {/* Login card section */}
        {/* border-1 border-modalBorderLightBlue px-30 pt-14 pb-40 flex flex-col gap-20 bg-loginCardBg rounded-6 */}
        <div className='w-full max-w-sm m-40 p-30 pt-9 pb-9 border border-modalBorderLightBlue bg-white rounded shadow-lg flex flex-col gap-5'>
          {/* Logo */}
          {/* <div className='flex justify-center mb-10 mr-24'>
            <GradeLinkIcon className='w-50px h-[50px]' />
          </div> */}

          {/* Username */}
          <InputV1
            placeholder='Username'
            value={creds.username}
            type='text'
            id='username'
            name='username'
            onChange={handleChange}
            error={credsError.username}
            errorText='Please enter your username'
            onKeyDown={handleKeyDown}
          />

          {/* Password */}
          <div className='relative mt-4'>
            <InputV1
              type={showPassword ? 'text' : 'password'}
              placeholder='Password'
              id='password'
              name='password'
              value={creds.password}
              onChange={handleChange}
              error={credsError.password}
              errorText='Please enter your password'
              className='pr-10'
              onKeyDown={handleKeyDown}
            />
            <div
              className='absolute right-3 top-2.5 cursor-pointer text-gray-500 hover:text-gray-700'
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <Visibility fontSize='small' /> : <VisibilityOff fontSize='small' />}
            </div>
          </div>

          {/* Login Button */}
          <Button
            title='Login'
            onClick={handleLogin}
            disabled={validateLoginForm() || isLoading}
            className='bg-[#1BB1E7] text-white hover:bg-[#1198d4] w-full mt-6'
          />
          <div>
            <div className='text-black-500 text-center mt-4'>
              Don’t have an account? &nbsp;
              <a href='/signup' className='text-[#084C62] font-semibold hover:underline'>
                Sign up
              </a>
            </div>
          </div>

          <div className='text-xs text-gray-400 mt-6 flex flex-col items-center justify-center'>
            <span>Powered by</span>
            <img src={damco} alt='Gradelink AI' className='w-[60px] h-[20px] mt-1' />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
