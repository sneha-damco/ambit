import { useState } from "react";

const EmbedLocation = () => {

  const [embedLocation, setEmbedLocation] = useState("/my-project/research-data");

  return (
    <div className='px-6 py-4 bg-white w-full border-2 border-gray-200 rounded-md'>
      <div className='flex items-center justify-between space-x-4'>
        <h4 className='font-semibold text-xl min-w-fit'>Embedding Location:</h4>
        <label htmlFor='location' hidden>
          Embeddding Location:
        </label>
        <input
          type='text'
          name='location'
          id='location'
          disabled={true}
          className='py-4 px-8 w-full border border-gray-400 rounded-md focus:border-blue-400 active:border-blue-500 focus:ring-2 duration-200 ease-in transition-color outline-none disabled:text-gray-500 disabled:cursor-not-allowed disabled:active:border-gray-400 disabled:focus:border-gray-400 '
          placeholder='Enter embedding location'
          value={embedLocation}
          onChange={(e) => setEmbedLocation(e.target.value)}
        />
      </div>
    </div>
  );
};

export default EmbedLocation;
