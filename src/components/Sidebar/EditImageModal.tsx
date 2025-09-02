import React, { useState, useEffect} from 'react';
import { Modal, Box, Typography, Avatar, Button, Stack, IconButton} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { closeProfileModal,  setProfileImage } from '../../store/action-creators';
import './editImage.css';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import CloseIcon from '@mui/icons-material/Close';

const modalOuterStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  p: 1,
};

const modalInnerStyle = {
  width: 380,
  maxWidth: 440,
  bgcolor: 'background.paper',
  p: 2,
  borderRadius: '16px',
  boxShadow: 24,
  textAlign: 'center',
};

const EditImageModal = () => {
  const dispatch = useDispatch();
  const { profileImage, isEditModalOpen } = useSelector((state: RootState) => state.profile);

  const [preview, setPreview] = useState(profileImage);
  const [newImageFile, setNewImageFile] = useState<File | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  // const user = useSelector((state: RootState) => state.login.user);

  const token = localStorage.getItem('token');

  let fetchUserName: any;

  if (token) {
    fetchUserName = JSON.parse(atob(token.split('.')[1]));
  }

  useEffect(() => {
    setPreview(profileImage || '');
    setNewImageFile(null);
  }, [profileImage, isEditModalOpen]);

  const handleImageChange = (e: any) => {
    const username = fetchUserName?.sub;
    const file = e.target.files?.[0];

    if (file && username) {
      setNewImageFile(file);
      setPreview(URL.createObjectURL(file));
      // dispatch(setProfileImage(username, file) as any); // Corrected dispatch
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleSave = () => {
    const username = fetchUserName?.sub;

    if (username) {
      if (newImageFile) {
        // const newUrl = URL.createObjectURL(newImageFile);
        dispatch(setProfileImage(username, newImageFile) as any);
      }
      dispatch(closeProfileModal() as any);
    }
  };

  const handleCancel = () => {
    dispatch(closeProfileModal() as any);
  };

  return (
    <Modal
      open={isEditModalOpen}
      onClose={handleCancel}
      aria-labelledby='edit-profile-picture-title'
      sx={{
        backdropFilter: 'blur(4px)',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        ...modalOuterStyle,
      }}
    >
      <Box sx={{ ...modalInnerStyle, position: 'relative' }}>
        <IconButton
          onClick={handleCancel}
          size='small'
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            color: '#6b7280', 
            border: '1px solid #ccc',
            padding: '4px',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: '#3862A0', 
              color: '#fff', 
              border: '1px solid #fff', 
            },
          }}
        >
          <CloseIcon />
        </IconButton>

        <Typography id='edit-profile-picture-title' variant='h6' mb={3}>
          Update Profile Picture
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            mb: 2,
            position: 'relative',
          }}
        >
          <Avatar
            src={preview}
            alt='Profile Preview'
            sx={{
              width: 128,
              height: 128,
              border: '2px solid #e0e0e0',
            }}
          />
          <IconButton
            onClick={handleButtonClick}
            sx={{
              position: 'absolute',
              bottom: 0,
              right: 'calc(50% - 64px)', // align to avatar edge
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              '&:hover': {
                backgroundColor: '#f5f5f5',
              },
            }}
          >
            <CameraAltIcon fontSize='small' />
          </IconButton>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            id='profile-image-upload'
            type='file'
            accept='.jpeg,.jpg,.png'
            onChange={handleImageChange}
            style={{ display: 'none' }}
          />
        </Box>
        
        <Stack direction='row' justifyContent='flex-end' spacing={1} mt={4} sx={{ pr: 2 }}>
          <Button
            onClick={handleSave}
            variant='contained'
            sx={{
              bgcolor: '#004A8F',
              '&:hover': { bgcolor: '#3862A0' },
              borderRadius: '9999px',
              px: 2,
              minWidth: 80,
              textTransform: 'none',
            }}
          >
            Save
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
};

export default EditImageModal;
