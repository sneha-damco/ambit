import { Alert, IconButton, Snackbar } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteToast } from '../store/action-creators';
import { CloseIcon } from '../assets/svg';

const StatusToast = () => {
  const { severity, msg, isOpen = true } = useSelector((state: any) => state?.status);
  const { content } = useSelector((state: any) => state?.content);
  const dispatch = useDispatch();

  const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
    event?.preventDefault();
    if (reason === 'clickaway') {
      return;
    }

    dispatch(deleteToast());
  };

  const action = (
    <React.Fragment>
      <IconButton size='small' aria-label='close' color='inherit' onClick={handleClose}>
        <CloseIcon />
      </IconButton>
    </React.Fragment>
  );

  const msgContent = content?.[msg] ?? msg;

  return (
    <div>
      <Snackbar
        open={isOpen}
        autoHideDuration={4000}
        onClose={handleClose}
        action={action}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        {isOpen && (
          <Alert variant='filled' severity={severity}>
            {msgContent}
          </Alert>
        )}
      </Snackbar>
    </div>
  );
};

export default StatusToast;
