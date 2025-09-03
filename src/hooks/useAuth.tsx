import { useEffect, useState } from 'react';
import { IUserInfo } from '../types/types';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearProfileModal } from '../store/action-creators';

const useAuth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isAuthenticated, setIsAuthenticated] = useState(true); // ✅ Always authenticated
  const [userInfo, setUserInfo] = useState<IUserInfo>({
    token: '',
    userId: 1,
    role: 'admin',
    username: 'admin',
  });

  const handleAuth = () => {
    // ✅ Always authenticated - no checks
    setIsAuthenticated(true);
    setUserInfo({
      token: '',
      userId: 1,
      role: 'admin',
      username: 'admin',
    });
  };

  const handleLogout = () => {
    // ✅ Clear everything and redirect to root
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
    
    // ✅ Redirect to root (chatbot) instead of login
    navigate('/');
  };

  useEffect(() => {
    handleAuth();
  }, []);

  return { isAuthenticated, userInfo, handleLogout };
};

export default useAuth;
