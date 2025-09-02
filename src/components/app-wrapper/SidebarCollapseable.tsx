import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AppLibraryIcon from '../../assets/svg/AppLibraryIcon';
import MenubarIcon from '../../assets/svg/MenubarIcon';
import BackIcon from '../../assets/svg/BackIcon';
import NewAppIcon from '../../assets/svg/NewAppIcon';
import KnowledgeSourceIcon from '../../assets/svg/KnowledgeSourceIcon';
import { useSelector } from 'react-redux';
import UserIcon from '../../assets/svg/UserIcon';
import ManualReviewIcon from '../../assets/svg/ManualReviewIcon';

interface sidebar {
  backgroundColor: string;
}
const SidebarCollapseable: React.FC<sidebar> = ({ backgroundColor }) => {
  const token = localStorage.getItem('token');

  let fetchRoles;

  if (token) {
    fetchRoles = JSON.parse(atob(token.split('.')[1]));
  }

  const isReviewer = fetchRoles?.roles.includes(2);
  const isAdmin = fetchRoles?.roles.includes(3);
  const location = useLocation();
  const { content } = useSelector((s: any) => s?.content);

  const [expandSideBar, setExpandSideBar] = useState(false);

  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (expandSideBar && sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setExpandSideBar(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [expandSideBar]);

  return (
    <div ref={sidebarRef} className='relative z-50'>
      <div className={`z-40 bg-${backgroundColor} text-white w-full h-full`}>
        <div className='py-16 px-16 flex items-center space-x-6'>
          <div onClick={() => setExpandSideBar(true)}>
            <MenubarIcon className='fill-white cursor-pointer' />
          </div>
        </div>
        <div className='mt-4 space-y- text-base'>
          {isAdmin && (
            <div className={`p-16 ${location.pathname === '/knowledge-source' && 'bg-white'}`}>
              <Link to='/knowledge-source'>
                <KnowledgeSourceIcon
                  className={`${location.pathname === '/knowledge-source' ? 'fill-black' : 'fill-white'}`}
                />
              </Link>
            </div>
          )}
          {isAdmin && (
            <div className={`p-16 ${location.pathname === '/llm-configure' && 'bg-white'}`}>
              <Link to='/llm-configure'>
                <AppLibraryIcon className={location.pathname === '/llm-configure' ? 'fill-black' : 'fill-white'} />
              </Link>
            </div>
          )}
          {(isAdmin || isReviewer) && (
            <div className={`p-16 ${location.pathname === '/chat-review' ? 'bg-white' : ''}`}>
              <Link to='/chat-review'>
                <ManualReviewIcon className={`${location.pathname === '/chat-review' ? 'fill-black' : 'fill-white'}`} />
              </Link>
            </div>
          )}

          {isAdmin && (
            <div className={`p-16 ${location.pathname === '/user-details' && 'bg-white'}`}>
              <Link to='/user-details'>
                <UserIcon className={` ${location.pathname === '/user-details' ? 'fill-black' : 'fill-white'}`} />
              </Link>
            </div>
          )}
        </div>
      </div>
      {expandSideBar && <div className='w-full h-full absolute top-0 left-0 bg-black bg-opacity-40 z-40' />}
      <div
        className={`z-50 absolute top-0 left-0 bg-baseLightBlue min-w-fit text-white w-[250px] h-full transition-transform duration-500 ease-in-out ${
          expandSideBar ? 'translate-x-0' : '-translate-x-[1000px]'
        }`}
      >
        <div className='py-4 px-8 flex justify-end items-center space-x-6'>
          <div onClick={() => setExpandSideBar(false)}>
            <BackIcon className='fill-white cursor-pointer mx-4' />
          </div>
        </div>

        <div className={`mt-10 flex flex-col gap-10`}>
          {(isAdmin || isReviewer) && (
            <Link
              to='/'
              className={`flex items-center p-16 gap-14 text-14 ${
                location.pathname === '/' ? 'bg-white text-black rounded-full py-10' : 'text-white'
              }`}
            >
              {/* <div className={`flex items-center p-16 gap-14 text-14`}> */}
              <NewAppIcon className={location.pathname === '/' ? 'fill-black' : 'fill-white'} />
              <span>{content?.sidebar_dashboard}</span>
              {/* </div> */}
            </Link>
          )}
          {isAdmin && (
            <Link
              to='/knowledge-source'
              className={`flex items-center p-16 gap-10 text-14 ${
                location.pathname === '/knowledge-source' ? 'bg-white text-black rounded-full py-10' : 'text-white'
              }`}
            >
              <KnowledgeSourceIcon
                className={`${location.pathname === '/knowledge-source' ? 'fill-black' : 'fill-white'}`}
              />
              <span className='line-clamp-1'>{content?.sidebar_manage_knowledge_source}</span>
            </Link>
          )}

          {isAdmin && (
            <Link
              to='/llm-configure'
              className={`flex items-center p-16 gap-14 text-14 ${
                location.pathname === '/llm-configure' ? 'bg-white text-black rounded-full py-10' : 'text-white'
              }`}
            >
              <AppLibraryIcon className={location.pathname === '/llm-configure' ? 'fill-black' : 'fill-white'} />
              <span>{content?.sidebar_application_library}</span>
            </Link>
          )}
          {(isAdmin || isReviewer) && (
            <Link
              to='/chat-review'
              className={`flex items-center p-16 gap-14 text-14 ${
                location.pathname === '/chat-review' ? 'bg-white text-black rounded-full py-10' : 'text-white'
              }`}
            >
              <ManualReviewIcon className={location.pathname === '/chat-review' ? 'fill-black' : 'fill-white'} />
              <span>{content?.sidebar_my_application}</span>
            </Link>
          )}

          {isAdmin && (
            <Link
              to='/user-details'
              className={`flex items-center p-16 gap-14 text-14  ${
                location.pathname === '/user-details' ? 'bg-white text-black rounded-full py-10' : 'text-white'
              }`}
            >
              <UserIcon className={location.pathname === '/user-details' ? 'fill-black' : 'fill-white'} />
              <span>{content?.user_details}</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default SidebarCollapseable;
