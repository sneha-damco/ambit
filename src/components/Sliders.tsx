import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const Sliders = (props: any) => {
  const marks = [
    {
      value: 0,
      label: '0',
    },
    {
      value: 1,
      label: '1',
    },
    {
      value: 50,
      label: '50',
    },
  ];

  function valuetext(value: number) {
    return `${value}`;
  }
  return (
    <Box sx={{ width: 'auto' }}>
      <Slider
        {...props}
        disabled={props?.disabled}
        aria-label='Always visible'
        min={props?.min}
        max={props?.max}
        getAriaValueText={valuetext}
        step={props?.step}
        marks={marks}
        valueLabelDisplay='auto'
      />
    </Box>
  );
};

export default Sliders;
