import React, { useEffect, useState } from 'react';
import { CircularProgress, InputAdornment, OutlinedInput, TextareaAutosize } from '@mui/material';
import { LLMOptionsCardIds } from '../../../../utils/constant';
import { UseAppCreationReturnType } from '../../../../types/types';
import { useDispatch, useSelector } from 'react-redux';
import { showErrorToast } from '../../../../store/action-creators';
import Tooltip, { TooltipProps, tooltipClasses } from '@mui/material/Tooltip';
import styled from '@emotion/styled';
import Sliders from '../../../../components/Sliders';
import AddLLMModal from '../../../../components/modals/addLLMModal/AddLLMModal';
import AddIcon from '../../../../assets/svg/AddIcon';
import EditLLMIcon from '../../../../assets/svg/EditLLMIcon';
import RunWhiteIcon from '../../../../assets/svg/RunWhiteIcon';
import { DeleteIcon } from '../../../../assets/svg';
import InfoIcon from '../../../../assets/svg/InfoIcon';
import { fetchLlmList, loadLLMs } from '../../../../store/APICalls';

interface PromptProps {
  controller: UseAppCreationReturnType;
}
type SelectLLMCardProps = {
  onClick?: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
  isSelected?: boolean;
  llm?: any;
  id?: string;
  disabled?: boolean;
};

const SelectLLMCard = ({
  onClick,
  onDelete,
  onEdit,
  isSelected = false,
  llm,
  disabled = false,
}: SelectLLMCardProps) => {
  return (
    <div className='bg-sliderCompBg flex items-center gap-2 border-1 rounded-6 border-borderLightestBlue p-8'>
      {!isSelected && (
        <>
          <p className='text-12 font-600 opacity-30 flex-1'>Add LLM</p>
          <div
            onClick={!disabled ? () => onClick?.() : () => {}}
            className={`p-4 hover:bg-bgLightestBlue border-1 border-sliderCompBg rounded-4 hover:border-1 hover:border-borderLightestBlue ${
              disabled ? 'pointer-events-none' : 'cursor-pointer'
            }`}
          >
            <AddIcon className='fill-btnPrimary' />
          </div>
        </>
      )}
      {isSelected && (
        <>
          <p className='text-12 font-600 flex-1'>{llm?.label}</p>
          <div
            onClick={!disabled ? () => onEdit?.() : () => {}}
            className={`${
              disabled ? 'pointer-events-none' : 'cursor-pointer'
            } p-4 hover:bg-bgLightestBlue border-1 border-sliderCompBg rounded-4 hover:border-1 hover:border-borderLightestBlue`}
          >
            <EditLLMIcon className='fill-btnPrimary' />
          </div>
          <div
            onClick={!disabled ? () => onDelete?.() : () => {}}
            className={`${
              disabled ? 'pointer-events-none' : 'cursor-pointer'
            } p-4 hover:bg-bgLightestBlue border-1 border-sliderCompBg rounded-4 hover:border-1 hover:border-borderLightestBlue`}
          >
            <DeleteIcon className='fill-btnPrimary' />
          </div>
        </>
      )}
    </div>
  );
};

const Prompt: React.FC<PromptProps> = ({ controller }) => {
  const { content } = useSelector((s: any) => s?.content);
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState<{
    modalId: string;
    isOpen: boolean;
  }>({ modalId: '', isOpen: false });

  type LLMOption = {
    label: string;
    value: string;
  };

  const [isLoad, setLoader] = useState(true);

  const [llmOptions, setLlmOptions] = useState<LLMOption[]>([]);

  const { state, setState, compareLLM, setSelectedLLMs, isLoading } = controller;
  const { llmComparison, isEdit } = state;

  const {
    instruction,
    query,
    temperature = 0,
    top_k = 0,
    top_p = 0,
    security_key,
    selectedLLMs = {},
    selectedLLM,
  } = llmComparison ?? {};

  const handleParamChanges = (key: string, value: any) => {
    setState((prev: any) => ({
      ...prev,
      llmComparison: {
        ...prev.llmComparison,
        [key]: value,
      },
    }));
  };

  useEffect(() => {
    dispatch<any>(loadLLMs()).then((res: any) => {
      if (res) {
        const { temperature, top_k, top_p, instruction, query, llms } = res;
        setState((prevState: any) => ({
          ...prevState,
          llmComparison: {
            ...prevState.llmComparison,
            temperature,
            top_k,
            top_p,
            selectedLLMs: llms,
            instruction,
            query,
          },
        }));
        if (res) {
          setLoader(false);
        }
      }
    });
  }, [dispatch]);

  useEffect(() => {
    dispatch<any>(fetchLlmList()).then((llms: any[]) => {
      console.log('llms', llms);
      const options = llms.map((llm) => ({
        label: llm.name,
        value: llm.model,
        // default: llm.default,
      }));
      setLlmOptions(options);
    });
  }, [dispatch]);

  const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
    <Tooltip {...props} classes={{ popper: className }} />
  ))(({}: any) => ({
    [`& .${tooltipClasses.arrow}`]: {
      '&:before': {
        border: '2px solid rgba(0, 0, 0, 0.25)',
      },
      color: '#F0FAFE',
    },
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: '#F4FAFE',
      color: '#000000',
      boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.25)',
      border: '2px solid rgba(0, 0, 0, 0.25)',
    },
  }));

  const submitQuery = () => {
    if (isLoading) return;
    if (!query?.length) {
      dispatch(showErrorToast('Please enter a prompt'));
      return;
    }
    compareLLM({ selectedLLMs });
  };

  const usedLLMs = Object.keys(selectedLLMs ?? {})?.map((x) => selectedLLMs && (selectedLLMs as any)[x]?.model);
  const allowedOptions = llmOptions?.filter(
    (x) => !usedLLMs?.includes(x?.value) || x?.value === (selectedLLMs as any)[openModal?.modalId]?.model
  );

  const deleteLLM = (modalId: string) => {
    setState((prev) => {
      const current = prev?.llmComparison?.selectedLLMs;
      let next: typeof current;

      if (Array.isArray(current)) {
        // modalId is the index in string form
        const idx = parseInt(modalId, 10);
        next = current.filter((_, i) => i !== idx);
      } else {
        // it's an object keyed by modalId
        const copy = { ...current } as Record<string, any>;
        delete copy[modalId];
        next = copy as any;
      }

      return {
        ...prev,
        llmComparison: {
          ...prev.llmComparison,
          selectedLLMs: next,
        },
      };
    });
  };

  useEffect(() => {
    if (selectedLLM?.model && isEdit) {
      if (Object.keys(selectedLLMs)?.length <= 1) {
        setSelectedLLMs({
          card1: {
            model: selectedLLM?.model,
            key: security_key,
            label: selectedLLM?.label,
          },
        });
      }
    }
  }, [selectedLLM]);

  const allowedToQuery = selectedLLMs && Object.keys(selectedLLMs)?.length > 0;

  return (
    <>
      {' '}
      {isLoad ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '40vh', // Or set to container height
          }}
        >
          <CircularProgress />
        </div>
      ) : (
        <div className='flex flex-col gap-24 pt-10'>
          <AddLLMModal
            modalId={openModal?.modalId}
            openModal={openModal?.isOpen}
            options={allowedOptions}
            selectedLLMs={selectedLLMs}
            setSelectedLLMs={setSelectedLLMs}
            closeModal={() => {
              setOpenModal({ modalId: '', isOpen: false });
            }}
          />
          <div className='flex flex-col gap-6'>
            <div className='flex justify-between items-center'>
              <h1 className='text-14 font-semibold'>System Prompt</h1>
              <LightTooltip
                arrow
                title={
                  <React.Fragment>
                    <p className='font-400 text-13'>
                      You can instruct LLM models through this box. You can assign a "role" to the bot. You can also
                      describe response behavior.
                    </p>
                  </React.Fragment>
                }
                placement='top-start'
              >
                <div className='cursor-pointer p-4 border-1 border-transparent hover:bg-bgLightestBlue border-sliderCompBg rounded-4 hover:border-1 hover:border-borderLightestBlue'>
                  <InfoIcon />
                </div>
              </LightTooltip>
            </div>
            <TextareaAutosize
              value={instruction}
              maxLength={500}
              onChange={(e: any) => handleParamChanges('instruction', e.target.value)}
              disabled={isLoading}
              className='w-full p-4 border-1 rounded-6 border-dividerBlue focus:border-blue-400 active:border-blue-500 focus:ring-2 duration-200 ease-in transition-color outline-none'
              minRows={2}
            />
          </div>
          {/* Left Section */}
          <div className='flex justify-between items-start w-full gap-24'>
            {/* Compare */}
            <div className='flex flex-col w-3/5 gap-14'>
              <label className='text-14 font-semibold' htmlFor='select_llm'>
                <span className='text-red-500 mr-0.5 font-bold'>*</span>
                {content['select_llms']}
              </label>
              <div className='w-full gap-14 p-14 bg-white h-full grid grid-cols-2 overflow-y-auto border-1 rounded-6 border-dividerBlue'>
                {LLMOptionsCardIds.map((_, idx) => {
                  const llm = (selectedLLMs as any[])[idx];
                  const isSelected = Boolean(llm?.model);

                  return (
                    <SelectLLMCard
                      key={idx}
                      id={`card${idx}`}
                      llm={llm}
                      isSelected={isSelected}
                      onClick={() => setOpenModal({ modalId: idx.toString(), isOpen: true })}
                      onEdit={() => setOpenModal({ modalId: idx.toString(), isOpen: true })}
                      onDelete={() => {
                        // we’ll handle deletion below
                        deleteLLM(idx.toString());
                      }}
                      disabled={isLoading}
                    />
                  );
                })}
              </div>
              {/* </div> */}
              {/* Prompt */}
              <div className='w-full px-1 min-h-fit relative space-y-1'>
                <label className='text-14 font-semibold' htmlFor='query'>
                  <span className='text-red-500 mr-0.5 font-bold'>*</span>
                  {content['label_type_your_query']}
                </label>
                <OutlinedInput
                  id='query'
                  name='query'
                  className='border-1 h-20 border-dividerBlue bg-white !rounded-sm focus:border-blue-400 active:border-blue-500 focus:ring-2 duration-200 ease-in transition-color outline-none w-full '
                  placeholder={content['placeholder_query_input']}
                  value={query}
                  disabled={!allowedToQuery || isLoading}
                  onKeyDown={(e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) =>
                    query && e.key === 'Enter' && submitQuery()
                  }
                  endAdornment={
                    <InputAdornment position='end'>
                      <div
                        onClick={submitQuery}
                        className={`cursor-pointer h-[40px] w-[40px] rounded-6 flex items-center justify-center bottom-4 bg-btnPrimary text-white font-semibold hover:bg-baseDarkBlue ${
                          (!allowedToQuery || !query || isLoading) && 'pointer-events-none bg-disabledGreyBtn'
                        }`}
                      >
                        <RunWhiteIcon className='fill-white w-4 h-4' />
                      </div>
                    </InputAdornment>
                  }
                  onChange={(e: any) => {
                    setState({
                      ...state,
                      llmComparison: {
                        ...state?.llmComparison,
                        query: e.target.value,
                      },
                    });
                  }}
                />
              </div>
            </div>

            {/* Right Section */}
            <div className='w-2/5 h-full p-14 space-y-2 bg-sliderDivBg border border-sliderDivBorder rounded-md'>
              <div className='px-4 flex items-center gap-2'>
                <p className='font-semibold'>
                  {content['advance_settings']}
                  <span className='font-normal text-optionalText'> ({content['optional']})</span>
                </p>{' '}
                <LightTooltip
                  arrow
                  title={
                    <div className='text-13 font-400 max-w-[250px] space-y-2'>
                      <div>
                        <strong>Temperature</strong>
                        <br />
                        Controls creativity level.
                        <br />
                        - Low: Focused, predictable
                        <br />- High: Imaginative, surprising
                      </div>
                      <div>
                        <strong>Top-k</strong>
                        <br />
                        Picks from top K options.
                        <br />
                        - Lower K: Safer, more focused
                        <br />- Higher K: More random and varied
                      </div>
                      <div>
                        <strong>Top-p</strong>
                        <br />
                        Selects from top words adding up to p probability.
                        <br />
                        - Lower P: Narrow, more deterministic
                        <br />- Higher P: Diverse, creative
                      </div>
                    </div>
                  }
                  placement='top-start'
                >
                  <div className='cursor-pointer p-4 border-1 border-transparent hover:bg-bgLightestBlue border-sliderCompBg rounded-4 hover:border-1 hover:border-borderLightestBlue'>
                    <InfoIcon />
                  </div>
                </LightTooltip>
              </div>
              <div className='h-60 px-4 overflow-y-auto space-y-3'>
                <div className='border border-sliderCompBorder bg-sliderCompBg rounded-md px-16 py-8'>
                  <p className='font-semibold text-sliderText text-sm'>
                    {content['temperature']}
                    <span className='font-extrabold ml-2'>{temperature}</span>
                  </p>
                  <p className='text-14 text-sliderText tracking-tight'>{content['temperature_subtitle']}</p>
                  <Sliders
                    name='temperature'
                    disabled={isLoading}
                    value={temperature}
                    onChange={(e: any) => handleParamChanges('temperature', e.target.value)}
                    min={0}
                    max={1}
                    step={0.1}
                    // onChange={(e: any) => setTemperature(parseFloat(e.target.value))}
                  />
                </div>
                <div className='border border-sliderCompBorder bg-sliderCompBg rounded-md px-16 py-8'>
                  <div className='flex items-center gap-2'>
                    <p className='font-semibold text-sliderText text-sm m-0'>
                      {content['top_k']} <span className='font-extrabold ml-2'>{top_k}</span>
                    </p>

                    <LightTooltip
                      arrow
                      title={
                        <React.Fragment>
                          <p className='font-400 text-13'>
                            <strong>Top-k</strong>
                            <br />
                            top-k is not applicable for OpenAI GPT-4o and GPT-4 Turbo
                          </p>
                        </React.Fragment>
                      }
                      placement='top'
                    >
                      <div className='cursor-pointer p-1 hover:bg-bgLightestBlue border border-transparent rounded-4 hover:border-borderLightestBlue'>
                        <InfoIcon className='w-4 h-4' />
                      </div>
                    </LightTooltip>
                  </div>

                  <p className='text-14 text-sliderText tracking-tight mt-2'>{content['top_k_subtitle']}</p>

                  <Sliders
                    min={0}
                    max={50}
                    step={1}
                    name='top_k'
                    disabled={isLoading}
                    value={top_k}
                    onChange={(value: number) => handleParamChanges('top_k', value)}
                  />
                </div>
                <div className='border border-sliderCompBorder bg-sliderCompBg rounded-md px-16 py-8'>
                  <p className='font-semibold text-sliderText text-sm'>
                    {content['top_p']} <span className='font-extrabold ml-2'>{top_p} </span>
                  </p>
                  <p className='text-14 text-sliderText tracking-tight'>{content['top_k_subtitle']}</p>
                  <Sliders
                    min={0}
                    max={1}
                    step={0.1}
                    name='top_p'
                    // value={topp}
                    disabled={isLoading}
                    value={top_p}
                    onChange={(e: any) => handleParamChanges('top_p', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Prompt;
