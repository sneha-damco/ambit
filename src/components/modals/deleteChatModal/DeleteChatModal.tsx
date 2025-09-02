import React from 'react';
import { useSelector } from 'react-redux';
import Button from '../../Button';

interface DeleteChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  chatTitle: string;
}

const DeleteChatModal: React.FC<DeleteChatModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  chatTitle,
}) => {
  const { content = {} } = useSelector((s: any) => s?.content || {});

  const modalClasses = `fixed inset-0 shadow-md z-50 flex items-center justify-center transition-transform duration-500 ${
    isOpen ? "translate-y-0" : "-translate-y-[1500px]"
  }`;

  return (
    <div className={modalClasses}>
      <div className="z-30 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white p-30 rounded-6 space-y-8 max-w-md">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">
              {content['delete_chat_title'] || 'Delete Chat'}
            </h3>
            <p className="text-gray-600">
              {content['delete_chat_message'] || 'Are you sure you want to delete this chat?'}
            </p>
            {chatTitle && (
              <p className="text-sm text-gray-500 mt-2 font-medium">
                "{chatTitle}"
              </p>
            )}
          </div>
          <div className="flex justify-center space-x-4">
            <Button
              title={content['cancel_btn'] || 'Cancel'}
              onClick={onClose}
              type="secondary"
              className="px-6"
            />
            <Button 
              title={content['delete_btn'] || 'Delete'} 
              onClick={onConfirm} 
              className="bg-red-600 hover:bg-red-700 px-6" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteChatModal; 