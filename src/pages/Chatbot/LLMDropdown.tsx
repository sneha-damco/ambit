import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FormControl, Select, MenuItem} from '@mui/material';
import { RootState } from '../../store/store';
import { getChatBotLlmsAction } from '../../store/action-creators/llmAction';

interface LLMDropdownProps {
  selectedLLM: string;
  setSelectedLLM: (value: string) => void;
}

const LLMDropdown = ({ selectedLLM, setSelectedLLM }: LLMDropdownProps) => {
  const dispatch = useDispatch();

  const { llms = [], error = null } = useSelector((state: RootState) => state.llm || {});
  const llmList = Array.isArray(llms) ? llms : [];

  useEffect(() => {
    dispatch(getChatBotLlmsAction() as any);
  }, [dispatch]);

  useEffect(() => {
    if (Array.isArray(llms) && llms.length > 0 && !selectedLLM) {
      const preferred = llms.find((llm: any) => llm.default === true);
      const selected = preferred ? preferred.label : llmList[0].label;
      setSelectedLLM(selected);
      dispatch({ type: 'SET_SELECTED_LLM', payload: selected });
    }
  }, [llms, selectedLLM, setSelectedLLM, dispatch]);

  const handleChange = (e: any) => {
    setSelectedLLM(e.target.value);
    dispatch({ type: 'SET_SELECTED_LLM', payload: e.target.value });
  };

  const sharedMenuItemStyle = {
  fontSize: '14px',
  padding: '4px 8px', // Uniform padding (top-bottom, left-right)
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '175px',
  minWidth: '100px',
  display: 'flex',
  alignItems: 'center',
};

  return (
    <div className='border-dividerGrayBorder'>
      <FormControl className='llm-dropdown' fullWidth>
        <Select
          value={selectedLLM}
          onChange={handleChange}
          MenuProps={{
            anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
            transformOrigin: { vertical: 'top', horizontal: 'left' },
            PaperProps: {
              sx:
                llmList.length === 0
                  ? {
                      width: '45px',
                      padding: 0,
                      fontSize: '11px',
                      overflow: 'hidden',
                      boxSizing: 'border-box',
                    }
                  : {
                      maxWidth: 175,
                      width: 'auto',
                      overflowX: 'auto',
                      padding: 0,
                    },
            },
          }}
          sx={{
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#3B82F6',
              borderWidth: '2px',
            },
          }}
        >
          {error ? (
            <MenuItem disabled sx={sharedMenuItemStyle}>Error loading LLMs</MenuItem>
          ) : !Array.isArray(llms) || llms.length === 0 ? (
            <MenuItem
              disabled
              sx={sharedMenuItemStyle}
            >
              loading
            </MenuItem>
          ) : (
            llmList.map((llm: any) => (
              <MenuItem
                key={llm.label}
                value={llm.label}
                sx={sharedMenuItemStyle}
              >
                {llm.label}
              </MenuItem>
            ))
          )}
        </Select>
      </FormControl>
    </div>
  );
};

export default LLMDropdown;
