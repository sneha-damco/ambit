import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import login from '../../assets/images/background.png';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { addToast, registerUser } from '../../store/action-creators';
import { GradeLinkLogo } from '../../assets/images/index.img';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import './login.css';
import { Tooltip } from '@mui/material';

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
        className={`w-full h-[41px] bg-white border text-[14px] border-[#A39B9B] outline-none focus:outline-none hover:outline-none rounded-6 !pr-12 !pl-10 ${className} ${
          error ? 'border-red-500' : ''
        }`}
      />
      {error && <p className='text-red-500 text-xs mt-1'>{errorText}</p>}
    </div>
  );
};

const isValidPassword = (password: string): boolean => {
  // Minimum 8 characters, at least one letter, one number, and one special character
  const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
  return regex.test(password);
};

const SignUp = () => {
  const dispatch: any = useDispatch(); // not recommended long-term
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [creds, setCreds] = useState({
    firstname: '',
    lastname: '',
    username: '',
    password: '',
  });

  useEffect(() => {
    // Set initial values here, e.g. from localStorage or API
    setCreds({
      firstname: '',
      lastname: '',
      username: '',
      password: '',
    });
  }, []);
  const [isLoading, setIsLoading] = useState(false);

  const [credsError, setCredsError] = useState({
    firstname: false,
    lastname: false,
    username: false,
    password: false,
  });
  //   const isLogin = location.pathname === '/login';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const param: string = e.target.name;
    let value = e.target.value;

    if (param === 'username') {
      value = value.toLowerCase();
    }

    if (value?.length === 0) {
      setCredsError({ ...credsError, [param]: true });
    } else {
      setCredsError({ ...credsError, [param]: false });
    }
    setCreds({ ...creds, [param]: value });
  };

  const signupUser = async (e: any) => {
    e.preventDefault();

    // Validate on submit
    const newErrors = {
      firstname: creds.firstname.trim() === '',
      lastname: creds.lastname.trim() === '',
      username: creds.username.trim() === '',
      password: creds.password.trim() === '' || !isValidPassword(creds.password),
    };

    setCredsError(newErrors);

    // If any errors exist, stop here
    const hasError = Object.values(newErrors).some((err) => err);
    if (hasError) return;

    setIsLoading(true);

    try {
      await dispatch(
        registerUser({
          first_name: creds.firstname,
          lastname: creds.lastname,
          username: creds.username,
          password: creds.password,
        })
      );

      dispatch(
        addToast({
          severity: 'success',
          msg: 'Registration Successful',
        })
      );

      navigate('/login');
    } catch (error: any) {
      const msg = error?.response?.data?.message ?? error?.message ?? 'Something went wrong';
      alert(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      signupUser(e);
    }
  };

  return (
    <div className='flex h-screen w-screen'>
      {/* Background image section */}
      <div
        className='h-screen w-screen bg-blue-100 bg-cover bg-center flex items-center justify-end'
        style={{ backgroundImage: `url(${login})` }}
      >
        <div className='w-full max-w-[450px] m-40 p-30 pt-9 pb-9 border border-modalBorderLightBlue bg-white rounded shadow-lg flex flex-col gap-7'>
          {/* Logo */}
          <div className='flex justify-center mb-10'>
            <img src={GradeLinkLogo} alt='GradeLink AI' className='w-50px h-[40px]' />
          </div>

          <div className='flex justify-center mb-10'>
            <h2 className='font-bold text-gray-500 text-xl'>Sign Up</h2>
          </div>

          <div className='flex gap-5'>
            {/* First Name Field */}
            <div className='w-1/2'>
              <label htmlFor='firstname' className='block text-sm font-medium text-gray-700 mb-1'>
                <span className='text-red-500 font-bold'> *</span> <b>First Name</b>
              </label>
              <InputV1
                placeholder='Enter First Name'
                value={creds.firstname}
                type='text'
                id='firstname'
                name='firstname'
                onChange={handleChange}
                error={credsError.firstname}
                errorText='Please enter your first name'
                onKeyDown={handleKeyDown}
              />
            </div>

            {/* Last Name Field */}
            <div className='w-1/2'>
              <label htmlFor='lastname' className='block text-sm font-medium text-gray-700 mb-1'>
                <span className='text-red-500 font-bold'> *</span> <b> Last Name </b>
              </label>
              <InputV1
                placeholder='Enter Last Name'
                value={creds.lastname}
                type='text'
                id='lastname'
                name='lastname'
                onChange={handleChange}
                error={credsError.lastname}
                errorText='Please enter your last name'
                onKeyDown={handleKeyDown}
              />
            </div>
          </div>

          <div className='flex gap-5'>
            {/* Username Field */}
            <div className='w-1/2'>
              <label htmlFor='username' className='block text-sm font-medium text-gray-700 mb-1'>
                <span className='text-red-500 font-bold'> *</span> <b> Username </b>
              </label>
              <InputV1
                placeholder='Enter Username'
                value={creds.username}
                type='text'
                id='username'
                name='username'
                onChange={handleChange}
                error={credsError.username}
                errorText='Please enter your username'
                onKeyDown={handleKeyDown}
                autoComplete='new-username'
              />
            </div>

            {/* Password Field */}
            <div className='w-1/2'>
              <label className='flex items-center mb-2 text-sm font-medium text-gray-700'>
                <span className='text-red-500 font-bold ml-1'>*</span>
                <b>Password</b>
                {/* Tooltip and Info Icon */}
                <Tooltip
                  placement='top'
                  arrow
                  title={
                    <div>
                      {/* <div className="text-xs font-medium mb-1">Password must include:</div> */}
                      <ul className='list-disc list-inside text-xs'>
                        <li>Minimum of 8 characters</li>
                        <li>At least one special character</li>
                        <li>One uppercase letter</li>
                        <li>One lowercase letter</li>
                        <li>One numeric character</li>
                      </ul>
                    </div>
                  }
                  componentsProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: '#e6f0ff', // Faint blue
                        color: '#1e3a8a', // Optional: deep blue text
                        fontSize: '12px',
                        padding: '8px 12px',
                        borderRadius: '6px',
                      },
                    },
                    arrow: {
                      sx: {
                        color: '#e6f0ff', // Same as tooltip background
                      },
                    },
                  }}
                >
                  <span className='ml-2 text-blue-500 cursor-pointer'>
                    <InfoOutlinedIcon sx={{ fontSize: 15, color: '#6b7280' }} />
                  </span>
                </Tooltip>
              </label>
              <div className='relative'>
                <InputV1
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Enter Password'
                  id='password'
                  name='password'
                  value={creds.password}
                  onChange={handleChange}
                  error={credsError.password}
                  className='pr-10'
                  onKeyDown={handleKeyDown}
                  errorText={
                    creds.password.length === 0
                      ? 'Please enter your password'
                      : 'Password must be at least 8 characters, include a number and a special character'
                  }
                  autoComplete='new-password'
                />
                <div
                  className='absolute right-3 top-2.5 cursor-pointer text-gray-500 hover:text-gray-700'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Visibility fontSize='small' /> : <VisibilityOff fontSize='small' />}
                </div>
              </div>
            </div>
          </div>
          <Button
            title='Sign Up'
            onClick={signupUser}
            // disabled={validateSignUpForm()}
            className='bg-[#1BB1E7] text-white hover:bg-[#1198d4] w-full mt-6'
          />
          <div>
            <div className='text-black-500 text-center mt-4'>
              Already have an account? &nbsp;
              <a href='/login' className='text-[#084C62] font-semibold hover:underline'>
                Sign In
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
