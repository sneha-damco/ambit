import SidebarChats from './SidebarChats';
import SidebarNavigation from './SidebarNavigation';
import { useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const isKnowledgeSource = location.pathname === '/knowledge-source';
  const isLibrarySource = location.pathname === '/library'
  const isChatReviewScreen = location.pathname === '/chat-review';
  const isUserDataScreen = location.pathname === '/user-details';
  const isEditChatScreen = location.pathname.startsWith('/edit-chatting/');
  const isLogin = location.pathname === '/login';


  return (
    <div className='flex'>
            {!isLogin && !isKnowledgeSource && !isLibrarySource &&!isChatReviewScreen && !isUserDataScreen && !isEditChatScreen && <SidebarNavigation /> }
      {!isKnowledgeSource && !isLibrarySource &&!isChatReviewScreen && !isUserDataScreen && !isEditChatScreen && !isLogin && <SidebarChats /> }
    </div>
  );
};

export default Sidebar;
