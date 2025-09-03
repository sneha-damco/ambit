import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import AppWrapper from './AppWrapper';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadContent } from '../store/action-creators';
import { routeWithElementList } from '../utils/routeList';
import { socket, reconnectSocket } from '../socket';
import { CONNECT, DISCONNECT } from '../constants/SocketConstants';
import Connect from './connect/Connect';
import AppLibrary from './appLibrary/AppLibrary';
import ChatReview from './chatReview/ChatReview';
import UserDataScreen from './userDetails/UserDataScreen';
import EditChatScreen from './chatReview/EditChatScreen';
import Login from './login/Login';
import SignUp from './login/SignUp';
import Chatbot from './Chatbot';
import StatusToast from '../components/AlertToast';
import ProtectedAdminRoute from '../routes/ProtectedAdminRoute';

const App = () => {
  const dispatch = useDispatch();
  const { features } = useSelector((s: any) => s?.content);
  const _routeWithElementList = routeWithElementList?.filter((route) => features[route?.feature]);

  useEffect(() => {
    const handleConnect = () => {
      console.log('Connected with server : ', socket?.id);
    };

    const handleDisconnect = () => {
      console.log('Disconnected from server : ', socket?.id);
    };

    // Add connection event listeners
    socket.on(CONNECT, handleConnect);
    socket.on(DISCONNECT, handleDisconnect);

    // Initialize socket connection
    const initializeSocket = async () => {
      try {
        await reconnectSocket();
        console.log('App socket initialized');
      } catch (error) {
        console.error('Failed to initialize socket in App:', error);
      }
    };

    initializeSocket();

    return () => {
      socket.off(CONNECT, handleConnect);
      socket.off(DISCONNECT, handleDisconnect);
    };
  }, []);

  const privateRoute = _routeWithElementList?.map((route) => {
    const Element = route?.element;
    // ✅ Fix the route path to handle root route properly
    const routePath = route?.route === '/' ? '' : route?.route;
    return {
      path: routePath,
      element: (
        <ProtectedAdminRoute allowedRoles={[1, 2, 3]}>
          <Element />
        </ProtectedAdminRoute>
      ),
      id: route?.route,
    };
  });

  useEffect(() => {
    dispatch(loadContent());
  }, []);

  const Root = () => {
    return <AppWrapper />;
  };

  const router = createBrowserRouter([
    {
      path: 'login',
      element: <Login />,
    },
    {
      path: 'signup',
      element: <SignUp />,
    },
    {
      path: '/',
      element: <Root />,
      children: [
        {
          index: true, // ✅ This makes the chatbot the default route for '/'
          element: (
            <ProtectedAdminRoute allowedRoles={[1, 2, 3]}>
              <Chatbot />
            </ProtectedAdminRoute>
          ),
        },
        ...privateRoute,
        {
          path: 'knowledge-source',
          element: (
            <ProtectedAdminRoute allowedRoles={[3]}>
              <Connect />
            </ProtectedAdminRoute>
          ),
        },
        {
          path: 'llm-configure',
          element: (
            <ProtectedAdminRoute allowedRoles={[3]}>
              <AppLibrary />
            </ProtectedAdminRoute>
          ),
        },
        {
          path: 'chat-review',
          element: (
            <ProtectedAdminRoute allowedRoles={[2, 3]}>
              <ChatReview />
            </ProtectedAdminRoute>
          ),
        },
        {
          path: 'user-details',
          element: (
            <ProtectedAdminRoute allowedRoles={[3]}>
              <UserDataScreen />
            </ProtectedAdminRoute>
          ),
        },
        {
          path: 'edit-chatting/:chat_id',
          element: (
            <ProtectedAdminRoute allowedRoles={[2, 3]}>
              <EditChatScreen />
            </ProtectedAdminRoute>
          ),
        },
        {
          path: 'chat/:chat_id',
          element: (
            <ProtectedAdminRoute allowedRoles={[1, 2, 3]}>
              <Chatbot />
            </ProtectedAdminRoute>
          ),
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
      <StatusToast />
    </>
  );
};

export default App;
