import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './app-wrapper/Navbar';

const Layout = ({ auth }: { auth: any }) => {
  const location = useLocation();
  const isKnowledgeSource = location.pathname === '/knowledge-source';
  const isLibrarySource = location.pathname === '/library';
  const isChatReviewScreen = location.pathname === '/chat-review';
  const isUserDataScreen = location.pathname === '/user-data';
  const isEditChatScreen = location.pathname.startsWith('/edit-chatting/');

  const shouldHideSidebar = isKnowledgeSource || isLibrarySource || isChatReviewScreen || isUserDataScreen || isEditChatScreen;

  return (
    <div className={`flex h-screen ${shouldHideSidebar ? '' : 'overflow-hidden'}`}>
      <div className='flex flex-col w-full min-h-screen'>
        <Navbar profileBg={'profileBox'} logoPath={'assistLg'} auth={auth} />
        <div
          style={{
            height: '-webkit-fill-available',
          }}
          className='p-20 bg-modalBgLightBlue overflow-auto'>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
