import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

const PreviewSklton = () => {
  return (
    <Stack spacing={1}>
      <Skeleton variant='text' height={30} />
      <Skeleton variant='text' height={60} />
      <div className='flex space-x-[20px]'>
        <Skeleton variant='rounded' width={310} height={60} />
        <Skeleton variant='rounded' width={310} height={60} />
      </div>
      <div className='flex space-x-[20px]'>
        <Skeleton variant='rounded' width={310} height={60} />
        <Skeleton variant='rounded' width={310} height={60} />
      </div>
    </Stack>
  );
};
export default PreviewSklton;
