import * as React from 'react';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

const ProfileSkelton = () => {
  return (
    <div className='w-full'>
        <Skeleton variant="text" height={15} />
    </div>
  );
}
export default ProfileSkelton