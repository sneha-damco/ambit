import React from 'react';
interface JSONFormatter {
    data:{}
}
export const JsonFormattedText: React.FC<JSONFormatter> =({ data }) => {

const formatObject = (obj: any, depth: number) => {
    const indentation = ' '.repeat(depth * 2);

    return (
         <code>
            <span>
                <span className='text-white'>{'{'} </span>
                {Object.entries(obj).map(([key, value], index) => (
                <p key={index} className="font-normal text-sm">
                    {indentation}
                    <span className="text-[#F9C96B]">{JSON.stringify(key)}</span>:
                    {typeof value === 'object'
                    ? formatObject(value, depth + 1)
                    : <span className="text-[#24B945]">{JSON.stringify(value)}</span>}
                    <span className='text-white'>,</span>
                </p>
                ))}
                <span className='text-white'>{indentation +'}'} </span>
            </span>
         </code>
    );
  };
  return <div className='bg-[bg-[#3C3A3A] pr-[16px]'>{formatObject(data, 0)}</div>;
};