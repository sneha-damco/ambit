import React from 'react';

interface PaginationProps {
  data: any[];
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (count: number) => void;
}

const PaginationComponent: React.FC<PaginationProps> = ({
  data,
  itemsPerPage,
  currentPage,
  onPageChange,
  onItemsPerPageChange,
}) => {
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const pageLimit = 5;

  const startPage = Math.max(1, currentPage - Math.floor(pageLimit / 2));
  const endPage = Math.min(totalPages, startPage + pageLimit - 1);
  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  if (data.length === 0) return <p>No data available</p>;

  return (
    <div className='flex items-center justify-between px-4 py-4 bg-white border-t'>
      {/* Dropdown */}
      <div className='flex items-center gap-2'>
        <span>Showing Entries Per Page:&nbsp;</span>
        <select
          className='border rounded px-2 py-1'
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
        >
          {[5, 10, 20, 50].map((val) => (
            <option key={val} value={val}>
              {val}
            </option>
          ))}
        </select>
      </div>

      {/* Page Navigation */}
      <div className='flex items-center gap-2'>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className='w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-200 disabled:opacity-50'
        >
          &#x25C0;
        </button>

        {pageNumbers.map((page) => (
          <button
            key={page}
            className={`w-8 h-8 flex items-center justify-center rounded-full border ${
              currentPage === page ? 'bg-blue-600 text-white' : 'hover:bg-gray-200'
            }`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className='w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-200 disabled:opacity-50'
        >
          &#x25B6;
        </button>
      </div>
    </div>
  );
};

export default PaginationComponent;
