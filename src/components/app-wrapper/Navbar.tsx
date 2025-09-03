import React, { useState } from 'react';
import { assistAILogo1, damco, GradeLinkLogo } from '../../assets/images/index.img';
import { useSelector } from 'react-redux';
import MenuOpenIcon from '../../assets/svg/MenuOpenIcon';
import { Avatar, Popover } from '@mui/material';
import LogoutIcon from '../../assets/svg/Logout';
import { RootState } from '../../store/store';
import PersonIcon from '../../assets/svg/PersonIcon';

const appLogo = {
  assistLg: assistAILogo1,
  damcoLg: damco,
};
interface navBar {
  skelton?: boolean;
  profileBg: string;
  logoPath: keyof typeof appLogo;
  auth: any;
}

type ExpandOptionsType = {
  anchorEl: any;
  isOpen: boolean;
};

const Navbar: React.FC<navBar> = ({ auth }) => {
  const { handleLogout } = auth;
  const [expandOptions, setExpandOptions] = useState<ExpandOptionsType>({
    anchorEl: null,
    isOpen: false,
  });
  const { content } = useSelector((s: any) => s?.content);

  const token = localStorage.getItem('token');

  let fetchRoles: any = {};

  // try {
  //   if (token) {
  //     const base64Url = token.split('.')[1];
  //     const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  //     fetchRoles = JSON.parse(atob(base64));
  //   }
  // } catch (err) {
  //   console.warn('Invalid token or decoding error:', err);
  //   fetchRoles = {};
  // }

  let roleIds: number[] = [];

  if (fetchRoles?.roles) {
    if (Array.isArray(fetchRoles?.roles)) {
      // Case: role is already an array
      roleIds = fetchRoles?.roles.map((id: any) => Number(id));
    } else if (typeof fetchRoles?.roles === 'string') {
      // Case: role is a comma-separated string
      roleIds = fetchRoles?.roles.split(',').map((id: string) => Number(id.trim()));
    } else {
      console.warn('Unexpected user.role format:', fetchRoles?.role);
    }
  }

  const roleMap: Record<number, string> = {
    1: 'user',
    2: 'reviewer',
    3: 'admin',
  };

  const roleNames = roleIds.map((id) => roleMap[id]).filter(Boolean);
  const profileImage = useSelector((state: RootState) => state.profile.profileImage);

  const handleClose = () => {
    setExpandOptions({
      anchorEl: null,
      isOpen: false,
    });
  };

  return (
    <div className='bg-white z-10 shadow-navShadow h-[74px] w-full flex justify-between'>
      {/* Title Section */}
      <div className='my-3 mx-6 leading-3 flex items-center space-x-2'>
        <img src={GradeLinkLogo} width={'100%'} alt='Gradelink Logo' />
      </div>
      {/* Right Section */}
      <div
        className={`items-stretch p-12 w-72 h-full relative cursor-pointer ${
          expandOptions?.isOpen ? 'bg-openProfileBox' : 'bg-profileBox'
        }`}
        onClick={(e) =>
          setExpandOptions((s: ExpandOptionsType) => {
            const ancEl = !s?.isOpen ? e?.currentTarget : null;
            const isOpen = expandOptions?.isOpen ? false : true;
            return {
              anchorEl: ancEl,
              isOpen: isOpen,
            };
          })
        }
      >
        <div
          className={`absolute w-[18px] h-[18px] ${
            expandOptions?.isOpen ? 'bg-openProfileBox' : 'bg-profileBox'
          } top-[28px] rotate-45 -left-1 -z-10`}
        />
        {/* Profile Section */}
        <div className='h-full px-4 leading-3 flex items-center justify-between'>
          {/* Profile Left Section */}
          <div className='flex gap-10 items-center'>
            {/* Profile Image */}
            <div className='w-[35px] h-[35px] inline-block overflow-hidden  border-white rounded-[6px]'>
              <Avatar
                src={profileImage || undefined}
                alt='user_img'
                sx={{
                  width: 34,
                  height: 34,
                  border: '1px solid #D1D5DB', // gray-300
                  bgcolor: '#ffffff', // ⬅ White bg for icon only
                }}
              >
                {!profileImage && <PersonIcon />} {/* gray-400 */}
              </Avatar>
            </div>
            {/* Username */}
            <div className='text-white flex flex-col gap-4'>
              {/* <h5 className="text-14 font-400">Welcome</h5> */}
              <h3 className='text-16 font-400'>Hi, {fetchRoles.sub}</h3>
              <h5 className='text-13 font-300 mt-4'>
                {roleNames.includes('admin') ? 'Administrator' : roleNames.includes('reviewer') ? 'Reviewer' : 'User'}
              </h5>
            </div>
          </div>
          {/* Option section */}
          <div className={`${expandOptions?.isOpen ? 'rotate-180' : ''} transition-all duration-300 cursor-pointer`}>
            <MenuOpenIcon />
          </div>
        </div>
        {/* Option Menu */}
        <Popover
          open={expandOptions?.isOpen}
          anchorEl={expandOptions?.anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          slotProps={{
            paper: {
              className: '!bg-docTypeCard !overflow-visible border-1 !border-cardBorder',
            },
          }}
        >
          <div className='-right-2.5 top-0 z-[99999] w-72 rounded-b-6 absolute shadow-md flex-col text-sm bg-topNavBg border-1 border-topNavBorder'>
            <div
              onClick={handleLogout}
              className='py-14 px-10 text-14 font-500 flex gap-10 cursor-pointer border-b-1 hover:bg-profileMenuHover rounded-sm'
            >
              <LogoutIcon />
              {content['navbar_menu_logout']}
            </div>
          </div>
        </Popover>
      </div>
    </div>
  );
};

export default Navbar;
