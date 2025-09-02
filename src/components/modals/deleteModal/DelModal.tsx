import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { bindActionCreators } from "redux";
import { actionCreators } from "../../../store";
import Button from "../../Button";

interface DelModalProps {
  id: string;
  deleteFun: (_id: string) => void;
}

const DelModal: React.FC<DelModalProps> = ({ id, deleteFun }) => {
  const dispatch = useDispatch();
  const { content = {} } = useSelector((s:any) => s?.content || {});

  const { toggleDeleteModal} = bindActionCreators(
    actionCreators,
    dispatch
  );

  const { showDeleteModal } = useSelector((state: any) => state.menu);

  const handleYesClick = () => {
    deleteFun(id);
  };

  const modalClasses = `fixed inset-0 shadow-md z-50 flex items-center justify-center transition-transform duration-500 ${
    showDeleteModal ? "translate-y-0 " : "-translate-y-[1500px]"
  }`;

  return (
    <div className={modalClasses}>
      <div className="z-30 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white p-30 rounded-6 space-y-8">
          <p className="">{content['confirm_action'] || 'Are you sure you want to delete this item?'}</p>
          <div className="flex justify-center space-x-2">
            <Button
              title={content['cancel_btn'] || 'Cancel'}
              onClick={() => toggleDeleteModal(true)}
              type="secondary"
            />
            <Button title={content['delete_btn'] || 'Delete'} onClick={handleYesClick} className="bg-[#3862A0] hover:bg-[#084C64]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DelModal;
