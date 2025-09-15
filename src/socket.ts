import { io, Socket } from 'socket.io-client';

// Create socket instance with proper connection options
export const socket: Socket = io('http://demo13.damcogroup.com:5019', {
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  timeout: 20000,
  forceNew: false,
  transports: ['websocket', 'polling'],
});

let isConnecting = false;

// Add connection event handlers
socket.on('connect', () => {
  isConnecting = false;
});

socket.on('disconnect', (reason) => {
  isConnecting = false;
  if (reason === 'io server disconnect') {
    // the disconnection was initiated by the server, you need to reconnect manually
    socket.connect();
  }
});

socket.on('connect_error', () => {
  isConnecting = false;
});

socket.on('reconnect', () => {
  isConnecting = false;
});

socket.on('reconnect_error', () => {
  isConnecting = false;
});

// Helper function to check if socket is connected
export const isSocketConnected = () => {
  return socket.connected;
};

// Helper function to ensure connection before emitting
export const emitWithConnectionCheck = (event: string, data: any): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (socket.connected) {
      socket.emit(event, data);
      resolve();
    } else {

      
      if (!isConnecting) {
        isConnecting = true;
        socket.connect();
      }
      
      // Wait for connection before emitting
      const timeout = setTimeout(() => {
        reject(new Error('Socket connection timeout'));
      }, 10000);
      
      socket.once('connect', () => {
        clearTimeout(timeout);
        socket.emit(event, data);
        resolve();
      });
      
      socket.once('connect_error', (error) => {
        clearTimeout(timeout);
        reject(error);
      });
    }
  });
};

// Helper function to reconnect socket
export const reconnectSocket = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (socket.connected) {
      resolve();
      return;
    }
    
    if (isConnecting) {
      // Wait for existing connection attempt
      socket.once('connect', () => resolve());
      socket.once('connect_error', reject);
      return;
    }
    
    isConnecting = true;
    
    const timeout = setTimeout(() => {
      reject(new Error('Socket reconnection timeout'));
    }, 10000);
    
    socket.connect();
    
    socket.once('connect', () => {
      clearTimeout(timeout);
      resolve();
    });
    
    socket.once('connect_error', (error) => {
      clearTimeout(timeout);
      reject(error);
    });
  });
};

// Helper function to wait for connection
export const waitForConnection = (): Promise<void> => {
  return new Promise((resolve) => {
    if (socket.connected) {
      resolve();
    } else {
      socket.once('connect', resolve);
    }
  });
};

export const addSocketListener = (event: string, handler: (...args: any[]) => void) => {
  socket.off(event, handler);
  socket.on(event, handler);
};


export const removeSocketListener = (event: string, handler: (...args: any[]) => void) => {
  socket.off(event, handler);
};
