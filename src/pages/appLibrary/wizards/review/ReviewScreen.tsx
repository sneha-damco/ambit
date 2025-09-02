import React from "react";

const ReviewScreen = () => {
  return (
    <div className=' h-full flex items-stretch justify-between space-x-2'>
      {/* API Info */}
      <div className=' w-2/5  p-16 bg-white border-2 border-gray-200 rounded-md space-y-4 '>
        <div className='px-8 py-4 bg-modalBgLightBlue border border-modalBorderLightBlue rounded-md'>
          <label className='font-semibold text-sm'>Endpoint: </label>
          <p className=' font-semibold text-sm tracking-wide'>
            http://www.example.com/endpoint
          </p>
        </div>
        <div className='px-8 py-4 bg-modalBgLightBlue border border-modalBorderLightBlue rounded-md'>
          <label className='font-semibold text-sm'>Description: </label>
          <p className=' text-sm'>API description will appear here</p>
        </div>
        <div className='px-8 py-4 bg-modalBgLightBlue border border-modalBorderLightBlue rounded-md'>
          <label className='font-semibold text-sm'>Parameters </label>
          <table className='w-full '>
            <thead className=' border-b border-gray-500'>
              <tr>
                <th className='p-8 text-sm ' colSpan={2}>
                  Name
                </th>
                <th className='p-8 text-sm ' colSpan={3}>
                  Description
                </th>
              </tr>
            </thead>
            <tbody className='font-normal'>
              <tr>
                <td className='p-8 text-sm text-left min-w-fit' colSpan={3}>
                  <div>
                    <p className='font-bold min-w-fit'>
                      query{' '}
                      <span className='text-red-500 mr-0.5 font-bold'>
                        * required
                      </span>
                    </p>
                    <p className='font-semibold text-xs'>string</p>
                    <p className='italic text-xs'>(body)</p>
                  </div>
                </td>
                <td className='p-8 text-sm text-center' colSpan={3}>
                  Use this parameter to provide your query
                </td>
              </tr>
            </tbody>
          </table>
          <div></div>
        </div>
      </div>
      <div className='w-3/5 p-16 bg-white border-2 border-gray-200 rounded-md '>
        <div className='px-8 py-4 bg-modalBgLightBlue border border-modalBorderLightBlue rounded-md'>
          <div className='bg-black border border-gray-400 text-white rounded-md'>
            <div className='w-full bg-gray-500 rounded-t-md border-b border-b-white px-8 py-4 '>
              <label className='font-semibold text-sm'>Response: </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewScreen;
