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
        {/* SidebarNavigation - Add width class here */}
        {/* {!isLogin && !isKnowledgeSource && !isLibrarySource &&!isChatReviewScreen && !isUserDataScreen && !isEditChatScreen && (
            
                <SidebarNavigation />
           
        )} */}
        
        {/* SidebarChats - Add width class here */}
        {!isKnowledgeSource && !isLibrarySource &&!isChatReviewScreen && !isUserDataScreen && !isEditChatScreen && !isLogin && (
            <div className="w-80"> {/* Added width container */}
                <SidebarChats />
            </div>
        )}
    </div>
  );
};

export default Sidebar;
