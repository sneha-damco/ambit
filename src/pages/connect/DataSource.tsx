import { useEffect, useState } from 'react';
import ConnectTable from './ConnectTable';
import { SearchIcon } from '../../assets/svg';
import { useDispatch, useSelector } from 'react-redux';
import { bindActionCreators } from 'redux';
import { actionCreators } from '../../store';
import useAppCreation from '../../hooks/useAppCreation';
import InputV1 from '../../components/Input/Input';

const DataSource = () => {
  const controller = useAppCreation();
  const dispatch = useDispatch();
  const { fetchDataSources } = bindActionCreators(actionCreators, dispatch);
  const [sortedDataPopulated, setSortedDataPopulated] = useState(false);

  const { sourceData } = useSelector((state: any) => state.connect);
  const [search, setSearch] = useState('');
  const [tableData, setTableData] = useState<any[]>([]);
  const [sortedData, setSortedData] = useState<any[]>([]);
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentSortColumn, setCurrentSortColumn] = useState<string | null>(null);

  useEffect(() => {
    if (sourceData.length !== tableData.length || sourceData !== tableData) {
      setTableData(sourceData);
      setSortedData(sourceData);
    }
    if (sortedData?.length <= 0 && !sortedDataPopulated) {
      if (sourceData.length) {
        setTableData(sourceData);
        setSortedData(sourceData);
        setSortedDataPopulated(true);
      }
    }
  }, [sourceData, sortedData]);

  useEffect(() => {
    if (sourceData.length <= 0) {
      fetchDataSources();
    }
  }, []);

  const handleSearchChange = (e: any) => {
    const value = e.target.value;
    setSearch(e.target.value);
    if (value.length >= 1) {
      const filteredData = sortedData.filter((item) =>
        Object.values(item).some(
          (value) => typeof value === 'string' && value.toLowerCase().includes(search.toLowerCase())
        )
      );
      setSortedData(filteredData);
    } else if (value.length === 0) {
      setSortedData(tableData);
    }
  };

 const handleSortClick = (param: string) => {
    let newSortOrder = 'asc';
    if (currentSortColumn === param) {
      newSortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
      setSortOrder(newSortOrder);
    } else {
      setCurrentSortColumn(param);
      setSortOrder('asc');
    }
  
    const sortData = [...sortedData].sort((a: any, b: any) => {
      const aValue = a?.[param];
      const bValue = b?.[param];
  
      if (aValue == null || bValue == null) return 0;
  
      if (param === 'created_at' || param === 'updated_at') {
        const aDate = new Date(aValue).getTime();
        const bDate = new Date(bValue).getTime();
  
        if (isNaN(aDate) || isNaN(bDate)) {
          return newSortOrder === 'asc'
            ? String(aValue).localeCompare(String(bValue))
            : String(bValue).localeCompare(String(aValue));
        }
  
        if (newSortOrder === 'asc') {
          return aDate - bDate;
        } else {
          return bDate - aDate;
        }
      }
  
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return newSortOrder === 'asc'
          ? aValue.toLowerCase().localeCompare(bValue.toLowerCase())
          : bValue.toLowerCase().localeCompare(aValue.toLowerCase());
      }
  
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return newSortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }
  
      if (Date.parse(aValue) && Date.parse(bValue)) {
        const aDate = new Date(aValue).getTime();
        const bDate = new Date(bValue).getTime();
  
        if (newSortOrder === 'asc') {
          return aDate - bDate;
        } else {
          return bDate - aDate;
        }
      }
  
      return 0;
    });
    setSortedData(sortData);
  };

  return (
    <div className='p-16  bg-white w-full border border-stone-200 rounded-md space-y-4 h-fit'>
      {/* Input field with search icon */}
      <div className='w-full flex justify-between border-b-1 border-dividerGrayBorder2'>
        <div className='text-18 font-600 pt-8'>Total {sortedData?.length} Sources Added</div>
        <div className='relative justify-end w-full sm:w-1/3 pb-16'>
          <div className='absolute inset-y-0 start-1 flex items-center ps-6 pb-16 pointer-events-none'>
            <SearchIcon className='w-4 h-4  text-gray-500 dark:text-gray-400' />
          </div>
          <label htmlFor='dataSource' hidden>
            Data Source
          </label>
          <InputV1
            type='search'
            className='w-full'
            id='dataSource'
            placeholder='Search'
            inputProps={{ maxLength: 50 }}
            value={search}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* Table Data */}
      <ConnectTable
        sortedData={sortedData}
        handleSortClick={handleSortClick}
        controller={controller}
        currentSortColumn={currentSortColumn}
        sortOrder={sortOrder}
      />
    </div>
  );
};

export default DataSource;
