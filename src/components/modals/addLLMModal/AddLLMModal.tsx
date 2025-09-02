import { MenuItem, OutlinedInput, Select } from "@mui/material";
import { useEffect, useState } from "react";
import Button from "../../Button";
import { useSelector } from "react-redux";

type AddLLMModalProps = {
  modalId: string;
  controller?: any;
  openModal?: boolean;
  options?: Array<any>;
  closeModal?: () => void;
  setSelectedLLMs?: any;
  selectedLLMs?: any;
};

const AddLLMModal = ({
  modalId,
  selectedLLMs,
  setSelectedLLMs,
  openModal,
  options,
  closeModal,
}: AddLLMModalProps) => {
  const { content } = useSelector((s: any) => s?.content);
  const [inputStates, setInputStates] = useState({
    key: "",
    model: "select",
    label: "",
  });

  const modalClasses = `fixed inset-0 shadow-md z-50 flex items-center justify-center transition-transform duration-500 ${
    openModal ? "translate-y-0 " : "-translate-y-[1500px]"
  }`;

  useEffect(() => {
    setInputStates({
      key: selectedLLMs?.[modalId]?.key ?? "",
      model: selectedLLMs?.[modalId]?.model ?? "select",
      label: selectedLLMs?.[modalId]?.label ?? "",
    });
  }, [modalId]);

  const onAdd = () => {
    let _selectedLLMs = selectedLLMs;
    _selectedLLMs = {
      ..._selectedLLMs,
      [modalId]: {
        ...inputStates,
      },
    };
    setSelectedLLMs(_selectedLLMs);
    setInputStates({
      key: "",
      model: "select",
      label: "",
    });
    closeModal?.();
  };

  const isDisabled =
    !inputStates?.key || !inputStates?.model || inputStates?.model === "select";

  return (
    <div className={modalClasses}>
      <div className="w-full h-full absolute bg-black bg-opacity-50"></div>
      <div
        className={`z-50 p-14 pt-0 flex flex-col gap-10 rounded-6 bg-white w-1/3 border-1 border-cardBorder`}
      >
        <h1 className="border-b-1 border-dividerGrayBorder py-16 text-18 font-600">
          {content?.add_llm}
        </h1>
        <div className="py-14 flex flex-col gap-20">
          <div className="flex flex-col gap-8">
            <h1 className="flex gap-2 text-14 font-600">
              <span className="text-textRed text-14 font-600">*</span>
              {content?.label_select_llm_type}
            </h1>
            <Select
              sx={{
                color: inputStates?.model === "select" ? "#999999" : "black",
                fontSize: "15px",
                fontWeight: "400",
              }}
              size="small"
              value={inputStates?.model}
              onChange={(e) => {
                const option = options?.find(
                  (option: any) => option?.value === e.target.value
                );
                setInputStates((s: any) => ({
                  ...s,
                  model: e?.target?.value,
                  label: option?.label,
                }));
              }}
            >
              <MenuItem
                value="select"
                sx={{ color: "#999999", fontSize: "15px", fontWeight: "400" }}
              >
                Select
              </MenuItem>
              {options?.map((opt) => {
                return (
                  <MenuItem
                    key={opt?.label}
                    selected={opt?.value === inputStates?.model}
                    value={opt?.value}
                    sx={{ fontSize: "15px", fontWeight: "400" }}
                  >
                    {opt?.label}
                  </MenuItem>
                );
              })}
            </Select>
          </div>
          <div className="flex flex-col gap-8">
            <h1 className="flex gap-2 text-14 font-600">
              <span className="text-textRed text-14 font-600">*</span>
              {content?.label_security_key}
            </h1>
            <OutlinedInput
              size="small"
              value={inputStates?.key ?? ""}
              onChange={(e) =>
                setInputStates((s: any) => ({
                  ...s,
                  key: e?.target?.value,
                }))
              }
            />
          </div>
        </div>
        <div className="flex gap-20 justify-end border-t-1 border-dividerGrayBorder pt-20">
          <Button
            title={content?.cancel_btn}
            onClick={closeModal}
            type="secondary"
          />
          <Button
            title={content?.add_btn}
            onClick={onAdd}
            disabled={isDisabled}
            className="bg-[#36538C] hover:bg-[#3862A0]"
          />
        </div>
      </div>
    </div>
  );
};

export default AddLLMModal;
