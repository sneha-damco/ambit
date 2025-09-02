import { useEffect, useState } from 'react';
import { IUserInfo } from '../types/types';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearProfileModal } from '../store/action-creators';

const useAuth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState<IUserInfo>();

  const { token, userId, role, username } = useSelector((state: any) => state?.login?.user);

  const _token = localStorage.getItem('token') || token || '';
  const _userId = parseInt(localStorage.getItem('userId') || '') || userId || 0;
  const _role = localStorage.getItem('role') || role || '';
  const _username = localStorage.getItem('username') || username || '';

  const handleAuth = () => {
    let newIsAuthenticated = false;
    let newUserInfo;

    if (_token && _userId && _role && _username) {
      newIsAuthenticated = true;
      newUserInfo = {
        token: _token,
        userId: _userId,
        role: _role,
        username: _username,
      };

      // updateUser();
    }
    setIsAuthenticated(newIsAuthenticated);
    setUserInfo(newUserInfo);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.clear();
    setIsAuthenticated(false);
    dispatch({ type: 'RESET_CHAT_QUERIES' });
    dispatch(clearProfileModal() as any);
    const newUserInfo = {
      token: '',
      userId: 0,
      role: '',
      username: '',
    };
    setUserInfo(newUserInfo);
    localStorage.removeItem('token');
    navigate('/login');
  };

  useEffect(() => {
    handleAuth();
  }, [_token, _userId, _role, _username]);

  return { isAuthenticated, userInfo, handleLogout };
};

export default useAuth;
