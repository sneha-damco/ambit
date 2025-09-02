import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import StatusToast from '../components/AlertToast';
import SidebarCollapseable from '../components/app-wrapper/SidebarCollapseable';
import useAuth from '../hooks/useAuth';
import { useEffect } from 'react';
import Navbar from '../components/app-wrapper/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import ProcessingStatusModal from './connect/statusModal';
import { isTokenExpired } from '../utils/functions';
import EditImageModal from '../components/Sidebar/EditImageModal';
import { getProfileImage } from '../store/action-creators';

const AppWrapper = () => {
  const auth = useAuth();
  const location = useLocation();
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const { isLoading, showSourceModal, showProcessStatusModal } = useSelector((state: any) => state.menu);

  useEffect(() => {
    const interval = setInterval(() => {
      const token = localStorage.getItem('token');
      if (!token || isTokenExpired(token)) {
        localStorage.clear();
        navigate('/login', { replace: true });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [navigate]);

  const isLogin = location.pathname === '/login';
  const isSignup = location.pathname === '/signup';
  const isKnowledgeSource = location.pathname === '/knowledge-source';
  const isLibrarySource = location.pathname === '/llm-configure';
  const isChatReviewScreen = location.pathname === '/chat-review';
  const isUserDataScreen = location.pathname === '/user-details';
  const isEditChatScreen = location.pathname.startsWith('/edit-chatting');

  useEffect(() => {
    if (!isLogin && !isSignup) {
      dispatch(getProfileImage() as any);
    }
  }, [dispatch]);

  return (
    <div className='flex flex-col h-screen w-screen overflow-hidden'>
      <EditImageModal />
      <ProcessingStatusModal />
      {showProcessStatusModal && <div className='z-40 absolute h-full w-full bg-black opacity-50'></div>}

      <div
        className={`flex h-screen font-lato overflow-hidden relative ${
          isLoading || showSourceModal || showProcessStatusModal ? 'opacity-30' : ''
        } `}
      >
        <StatusToast />

        {isKnowledgeSource ||
        isLibrarySource ||
        isChatReviewScreen ||
        isUserDataScreen ||
        (isEditChatScreen && !isLogin && !isSignup) ? (
          <SidebarCollapseable backgroundColor='baseLightBlue' />
        ) : (
          <Sidebar />
        )}

        <div className='flex flex-col w-full min-h-screen overflow-hidden'>
          <div className='flex-1 overflow-y-auto p-0 bg-modalBgLightBlue'>
            {/* Hide Navbar on EditChatScreen */}
            {!isEditChatScreen && // Check for EditChatScreen and prevent rendering of Navbar if true
              (isKnowledgeSource || isLibrarySource || isChatReviewScreen || isUserDataScreen || isEditChatScreen) &&
              !isLogin &&
              !isSignup && <Navbar profileBg='profileBox' logoPath='assistLg' auth={auth} />}
            <div
              style={{
                height: '-webkit-fill-available',
              }}
            >
              <Outlet />
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default AppWrapper;
