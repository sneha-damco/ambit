import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { routeList } from '../../utils/routeList';
import { Link, useNavigate } from 'react-router-dom';
import { LogoutIcon, SettingIcon } from '../../assets/svg';
import { useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { RootState } from '../../store/store';
import { openProfileModal } from '../../store/action-creators';
import { Avatar } from '@mui/material';
import PersonIcon from '../../assets/svg/PersonIcon';

const SidebarNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const token = localStorage.getItem('token');

  let fetchRoles;

  // if (token) {
  //   fetchRoles = JSON.parse(atob(token.split('.')[1]));
  // }

  const profileImage = useSelector((state: RootState) => state.profile.profileImage);
  const { features } = useSelector((s: any) => s?.content);
  const allowRouteList = routeList?.filter((route) => features[route?.feature]);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null); // State to control Popover anchor
  const [openPopover, setOpenPopover] = useState(false); // State to control Popover visibility
  const { handleLogout } = useAuth();

  let roleIds: number[] = [];

  // if (fetchRoles?.roles) {
  //   if (Array.isArray(fetchRoles?.roles)) {
  //     roleIds = fetchRoles?.roles.map((id: any) => Number(id));
  //   } else if (typeof fetchRoles?.roles === 'string') {
  //     roleIds = fetchRoles?.roles.split(',').map((id: string) => Number(id.trim()));
  //   } else {
  //     console.warn('Unexpected user.role format:', fetchRoles?.roles);
  //   }
  // }

  const roleMap: Record<number, string> = {
    1: 'user',
    2: 'reviewer',
    3: 'admin',
  };

  const roleNames = roleIds.map((id) => roleMap[id]).filter(Boolean);
  const isAdmin = roleNames.includes('admin');
  const isReviewer = roleNames.includes('reviewer');

  const handleSidebarItemClick = (route: string) => {
    const currentPath = window.location.pathname;

    if ((route.startsWith('/chat') && currentPath.startsWith('/chat')) || (route === '/' && currentPath === '/')) {
      dispatch({ type: 'RESET_CHAT_QUERIES' });
      navigate('/', { replace: true });
    } else {
      navigate(route);
    }
  };

  const settingsHandler = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenPopover(true);
  };

  return (
    <div className='pt-0 px-2 bg-[#f30402] flex flex-col gap-24 border-themeBorder border-1'>
      <div className='flex flex-col h-full'>
        <div className='h-full'>
          {allowRouteList?.map(({ MenuIcon, activeRoutes, route, ...rest }, i) => {
            const pathArr = location.pathname.split('/') ?? [];
            const isActive = activeRoutes?.includes(pathArr?.[1] || '');
            const menuStyle = isActive
              ? {
                  className: 'bg-white border-1 border-r-0 border-themeBorder scale-105',
                  iconColor: '#1C1B1F',
                  textColor: 'text-darkGray font-600',
                }
              : {
                  className: '',
                  iconColor: '#1C1B1F',
                  textColor: 'white',
                };

            return (
              <Link
                key={route}
                to={route || '/'}
                onClick={() => handleSidebarItemClick(route)}
                className={`${menuStyle?.className} flex gap-14 items-center justify-start w-[60px] h-[60px] p-[18px] ${
                  route === 'dashboard' && 'pointer-events-none'
                }`}
              >
                <div>
                  <MenuIcon color={menuStyle?.iconColor} />
                </div>
                <h2
                  style={{
                    transitionDelay: `${i + 3}00ms`,
                  }}
                  className={`whitespace-pre duration-200 opacity-0 translate-x-28 overflow-hidden ${menuStyle?.textColor} `}
                >
                  {rest?.title}
                </h2>
              </Link>
            );
          })}
        </div>
        <div className='border-t-1 border-themeBorder flex flex-col items-center gap-4 py-4'>
          
          {/* <div
            className='w-12 h-12 flex items-center justify-center rounded-full  hover:bg-sidebarIconHoverBg cursor-pointer hover:scale-105 '
            onClick={() => dispatch(openProfileModal() as any)}
          > */}
            {/* <Avatar
              src={profileImage || undefined}
              alt='user_img'
              className='text-white hover:bg-[#084C64]'
              sx={{
                width: 26,
                height: 26,
                border: '1px solid #e0e0e0', // gray-300
                //  bgcolor: '#ffffff', // ⬅ White bg for icon only
              }}
            > */}
              {/* {!profileImage && <PersonIcon />} gray-400 */}
            {/* </Avatar> */}
          {/* </div> */}

          
          {(isAdmin || isReviewer) && (
            <div className='p-16 hover:bg-sidebarIconHoverBg cursor-pointer hover:scale-105' onClick={settingsHandler}>
              <Link to={isAdmin ? '/knowledge-source' : '/chat-review'}>
                <SettingIcon className='text-white hover:bg-[#084C64]' />
              </Link>
            </div>
          )}

          {/* <div onClick={handleLogout} className='p-16 hover:bg-sidebarIconHoverBg cursor-pointer hover:scale-105'>
            <LogoutIcon className='text-white hover:bg-[#084C64]' />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default SidebarNavigation;
