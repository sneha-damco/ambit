import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { bindActionCreators } from 'redux';
import { actionCreators } from '../../store';
import { SourceTypeEnum } from '../../utils/constant';
import Tooltip, { TooltipProps, tooltipClasses } from '@mui/material/Tooltip';
import styled from '@emotion/styled';
import { Checkbox, CircularProgress } from '@mui/material';
import { UseAppCreationReturnType } from '../../types/types';
import { convertBytestoMegaBytes } from '../../utils/functions';
import DelModal from '../../components/modals/deleteModal/DelModal';
import { formatEtcToGmt } from '../../utils/formatGmtToEtc';
import { useNavigate } from 'react-router-dom';
import EditLLMIcon from '../../assets/svg/EditLLMIcon';
import PaginationComponent from '../pagination';

interface ConnectTableProps {
  sortedData: any[];
  editable?: boolean;
  selectable?: boolean;
  handleSortClick: (columnKey: string) => void;
  controller: UseAppCreationReturnType;
  currentSortColumn?: string | null;
  sortOrder?: string;
}
interface IRefreshSettings {
  refresh_frequency: string;
  date?: string;
  time: string;
  day?: string;
}

interface ISourceInfo {
  url?: string;
  host?: string;
  username?: string;
  password?: string;
  database_type?: string;
  port_number?: number;
  database_name?: string;
  cloud_type?: string;
  cloud_service_type?: string;
  access_key_id?: string;
  secret_access_key?: string;
  folder_path?: string;
  sas?: string;
  storage_account_name?: string;
  mail_server?: string;
  file?: string;
}

enum StatusEnum {
  Validated = 'validated',
  Fresh = 'fresh',
  Unsuccessful = 'unsuccessful',
}

interface ISourceData {
  client_id: number;
  id: string;
  name: string;
  source_type: string;
  description: string;
  status: StatusEnum;
  created_at: string;
  updated_at: string;
  size: string;
  refreshSettings: IRefreshSettings;
  source_info: ISourceInfo;
  username: string;
  user_id: string;
}
const ChatTable: React.FC<ConnectTableProps> = ({
  sortedData,
  selectable,
  handleSortClick,
  controller,
  currentSortColumn,
  sortOrder,
}) => {
  // const { isLoading} = controller;
  const [isLoading, setIsLoading] = useState(true);
  const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
    <Tooltip {...props} classes={{ popper: className }} />
  ))(({}) => ({
    [`& .${tooltipClasses.arrow}`]: {
      '&:before': {
        border: '1px solid rgba(0, 0, 0, 0.25)',
      },
      color: '#F4FAFE',
    },
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: '#F4FAFE',
      color: '#000000',
      boxShadow: '0px 0px 4px 0px #00000040',
      border: '1px solid rgba(0, 0, 0, 0.25)',
      position: 'absolute',
      top: '-40px',
      left: '5px',
      minWidth: '200px',
    },
  }));

  const dispatch = useDispatch();
  const { content = {} } = useSelector((s: any) => s?.content || {});

  const [page, setPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const paginatedData = React.useMemo(() => {
    const startIndex = (page - 1) * rowsPerPage;
    if (startIndex >= sortedData.length && page !== 1) {
      setPage(1);
      return sortedData.slice(0, rowsPerPage);
    }
    return sortedData.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedData, page, rowsPerPage]);

  const { removeSource } = bindActionCreators(actionCreators, dispatch);

  const { reviewChats } = useSelector((state: any) => state.chat);
  const [selectAll, setSelectAll] = useState(false);

  const [sourceToDeleteId, setSourceToDeleteId] = useState('');

  const { state, setState } = controller;

  const handleSelectAllChange = () => {
    setSelectAll(!selectAll);
    const _sortedData = structuredClone(sortedData ?? []);
    const _allRows = selectAll
      ? []
      : _sortedData?.map((x: any) => x.overall_status === 'pending' && x?._id).filter((x: any) => x !== false);

    setState((s) => {
      return {
        ...s,
        selectedKnowledgeSource: _allRows,
      };
    });
  };

  const handleCheckboxClick = (id: string) => {
    const _sortedData = structuredClone(sortedData ?? []);
    const _state = structuredClone(state);
    const _row = _sortedData?.find((x: any) => x?._id === id);
    // const _selectedSources = state?.selectedKnowledgeSource ?? [];
    const _selectedSources = _state?.selectedKnowledgeSource ?? [];
    const _isExists = _selectedSources?.findIndex((x: any) => x === _row?._id) ?? -1;
    if (_isExists >= 0) {
      setState((s) => {
        return {
          ...s,
          selectedKnowledgeSource: _selectedSources?.filter((x: string) => x !== id),
        };
      });
    } else {
      const _updatedSources = _selectedSources ?? [];
      _updatedSources.push(id);
      setState((s) => {
        return {
          ...s,
          selectedKnowledgeSource: _updatedSources,
        };
      });
    }
  };

  const navigate = useNavigate();
  const handleEditChatClick = (chat_id: string) => {
    if (chat_id) {
      navigate(`/edit-chatting/${chat_id}`);
    } else {
      console.warn('Invalid chat ID passed to handleEditChatClick');
    }
  };

  useEffect(() => {
    if (reviewChats?.length) {
      setIsLoading(false);
    }
  });

  // Custom Separate Sort Arrows Component
  const SeparateSortArrows: React.FC<{
    columnKey: string;
    currentSortColumn?: string | null;
    sortOrder?: string;
    onSortClick: (columnKey: string) => void;
  }> = ({ columnKey, currentSortColumn, sortOrder, onSortClick }) => {
    const validCurrentSortColumn = currentSortColumn || null;
    const validSortOrder = sortOrder || 'asc';

    const isActive = validCurrentSortColumn === columnKey;
    const isAscending = validSortOrder === 'asc';

    const getUpArrowColor = () => {
      if (!isActive) {
        return '#9CA3AF'; // color for inactive/default state
      }
      return isAscending ? '#60A5FA' : '#9CA3AF'; // Dark blue when ascending, gray when descending
    };

    const getDownArrowColor = () => {
      if (!isActive) {
        return '#9CA3AF'; // color for inactive/default state
      }
      return !isAscending ? '#60A5FA' : '#9CA3AF'; // Light blue when descending, gray when ascending
    };

    const handleUpClick = () => {
      if (isActive && isAscending) {
        onSortClick(columnKey);
      } else {
        onSortClick(columnKey);
      }
    };

    const handleDownClick = () => {
      if (isActive && !isAscending) {
        onSortClick(columnKey);
      } else {
        onSortClick(columnKey);
      }
    };

    return (
      <div className='flex items-center'>
        {/* Up Arrow */}
        <div
          onClick={handleUpClick}
          className='cursor-pointer transition-all duration-200 hover:scale-110 -mr-12'
          title={isActive && isAscending ? 'Sorted ascending' : ''}
        >
          <svg
            width='24'
            height='24'
            viewBox='0 0 25 24'
            xmlns='http://www.w3.org/2000/svg'
            className='transition-colors duration-200'
          >
            <path d='M9.16672 3L5.16672 7H8.16672V14H10.1667V7H13.1667L9.16672 3Z' fill={getUpArrowColor()} />
          </svg>
        </div>

        {/* Down Arrow */}
        <div
          onClick={handleDownClick}
          className='cursor-pointer transition-all duration-200 hover:scale-110 -ml-12'
          title={
            isActive && !isAscending
              ? 'Sorted descending'
              : !isActive
                ? ''
                : 'Sorted ascending'
          }
        >
          <svg
            width='24'
            height='24'
            viewBox='0 0 25 24'
            xmlns='http://www.w3.org/2000/svg'
            className='transition-colors duration-200'
          >
            <path d='M16.1667 17V10H14.1667V17H11.1667L15.1667 21L19.1667 17H16.1667Z' fill={getDownArrowColor()} />
          </svg>
        </div>
      </div>
    );
  };

  // Enhanced sort click handler with error handling
  const handleSortClickWithErrorHandling = (columnKey: string) => {
    try {
      if (!columnKey || typeof columnKey !== 'string') {
        console.warn('Invalid column key provided for sorting');
        return;
      }

      if (typeof handleSortClick !== 'function') {
        console.error('handleSortClick is not a function');
        return;
      }

      handleSortClick(columnKey);
    } catch (error) {
      console.error('Error in sort click handler:', error);
    }
  };

  return (
    <div className='px-1 flex-gsource flex-1 max-h-full overflow-y-auto scrollbar-thin scrollbar-thumb-bgLightestBlue scrollbar-track-lightBlue scrollbar-track-rounded-lg scrollbar-thumb-rounded-lg'>
      {isLoading ? (
        <div className='w-full flex justify-center'>
          <CircularProgress size={25} />
        </div>
      ) : (
        <>
          {reviewChats?.length ? (
            <>
              {Array.isArray(sortedData) && sortedData.length ? (
                <>
                  <table className='w-full relative border-1 border-tableBorder'>
                    <thead className='border-1 border-tableBorder'>
                      <tr className='bg-tableHeaderBg sticky top-0'>
                        {/* enable */}
                        {selectable !== null && selectable ? (
                          <>
                            <th className='border-r-1 border-tableBorder w-10'>
                              {/* Checkbox for select all */}
                              <div className='flex items-center justify-center'>
                                <Checkbox checked={selectAll} value={selectAll} onClick={handleSelectAllChange} />
                              </div>
                            </th>
                          </>
                        ) : (
                          <></>
                        )}
                        <th className='p-10 border-r-1 border-tableBorder'>
                          <div className='flex items-center justify-between text-16 font-500'>
                            {content['chat_review_table_header_name'] || 'Conversation'}
                            <SeparateSortArrows
                              columnKey='description'
                              currentSortColumn={currentSortColumn}
                              sortOrder={sortOrder}
                              onSortClick={handleSortClickWithErrorHandling}
                            />
                          </div>
                        </th>
                        <th className='p-10 border-r-1 border-tableBorder w-28'>
                          <div className='flex items-center justify-between text-16 font-500'>
                            {content['chat_review_table_header_type'] || 'User'}
                            <SeparateSortArrows
                              columnKey='user_id'
                              currentSortColumn={currentSortColumn}
                              sortOrder={sortOrder}
                              onSortClick={handleSortClickWithErrorHandling}
                            />
                          </div>
                        </th>
                        {selectable === null || !selectable ? (
                          <>
                            <th className='p-10 border-r-1 border-tableBorder w-32'>
                              <div className='flex items-center justify-between text-16 font-500'>
                                {content['chat_review_table_header_status'] || 'Status'}
                                <SeparateSortArrows
                                  columnKey='status'
                                  currentSortColumn={currentSortColumn}
                                  sortOrder={sortOrder}
                                  onSortClick={handleSortClickWithErrorHandling}
                                />
                              </div>
                            </th>
                          </>
                        ) : (
                          <></>
                        )}
                        <th className='p-10 border-r-1 border-tableBorder w-56'>
                          <div className='flex items-center justify-between text-16 font-500'>
                            {content['chat_review_table_header_created_at'] || 'Created On'}
                            <SeparateSortArrows
                              columnKey='created_at'
                              currentSortColumn={currentSortColumn}
                              sortOrder={sortOrder}
                              onSortClick={handleSortClickWithErrorHandling}
                            />
                          </div>
                        </th>
                        <th className='p-10 border-r-1 border-tableBorder w-56'>
                          <div className='flex items-center justify-between text-16 font-500'>
                            {content['chat_review_table_header_updated_at'] || 'Last Updated On'}
                            <SeparateSortArrows
                              columnKey='updated_at'
                              currentSortColumn={currentSortColumn}
                              sortOrder={sortOrder}
                              onSortClick={handleSortClickWithErrorHandling}
                            />
                          </div>
                        </th>
                 
                        {selectable === null || !selectable ? (
                          <>
                            <th className='p-10 border-r-1 border-tableBorder w-28 font-normal'>
                              {content['table_header_action'] || 'Action'}
                            </th>
                          </>
                        ) : (
                          <></>
                        )}
                      </tr>
                    </thead>
                    <tbody className='divide-y'>
                      {/* { Array.isArray(displayedData) && displayedData.map((source, index) =>{ */}
                      {Array.isArray(paginatedData) &&
                        paginatedData.map((source: ISourceData, index) => {
                          const isRefreshEnabled = source?.source_type === SourceTypeEnum?.LOCAL;
                          const isChecked = state?.selectedKnowledgeSource?.includes(source?.id);

                          return selectable !== null && selectable ? (
                            source?.status === 'validated' && (
                              <tr
                                key={index}
                                className={`${
                                  isChecked
                                    ? 'bg-tableSelectedRowBg border-tableSelectedRowBorder'
                                    : 'hover:bg-gray-100 border-tableBorder'
                                  } border-1`}
                              >
                                <td className='border-r-1 border-tableBorder'>
                                  <div className='flex items-center justify-center'>
                                    <Checkbox
                                      className='text-center'
                                      value={selectAll || isChecked}
                                      checked={selectAll || isChecked}
                                      onClick={() => handleCheckboxClick(source?.id)}
                                    />
                                  </div>
                                </td>
                                <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                  {source?.description}
                                </td>
                                <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                  {source?.source_type}
                                </td>
                                {selectable === null || !selectable ? (
                                  <>
                                    <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                      {/* Status needs seperate component */}
                                      <div
                                        className={`text-14 capitalize text-center p-4 md:py-4 md:px-8  text-stone-500 font-semibold rounded-full  ${
                                          source?.status === (StatusEnum.Fresh as StatusEnum)
                                            ? 'bg-[#087125]'
                                            : source?.status === StatusEnum?.Validated
                                              ? 'bg-[#E38023]'
                                              : source?.status === StatusEnum?.Unsuccessful
                                                ? 'bg-statusUnsuccessful'
                                                : 'bg-black'
                                          }`}
                                      // onClick={() => handleStatusClick(source?.id, source?.name, source?.status)}
                                      >
                                        {source?.status}
                                      </div>
                                    </td>
                                  </>
                                ) : (
                                  <></>
                                )}

                                <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                  {' '}
                                  {formatEtcToGmt(source?.created_at)}
                                </td>
                                <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                  {' '}
                                  {formatEtcToGmt(source?.updated_at)}
                                </td>
                                <td
                                  className={`p-10 flex justify-end text-14 font-400 text-tableText ${
                                    !source?.size && 'justify-center'
                                    }`}
                                >
                                  {' '}
                                  {convertBytestoMegaBytes(source?.size)}
                                </td>
                              </tr>
                            )
                          ) : (
                            <tr key={index} className='hover:bg-blue-100 border-1 border-tableBorder'>
                              <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                {source?.description}
                              </td>
                              {/* </LightTooltip> */}
                              <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                {source?.user_id}
                              </td>
                              {selectable === null || !selectable ? (
                                <>
                                  <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                    {/* Status needs seperate component */}
                                    <div
                                      className={`text-13 capitalize text-center p-3  text-white font-semibold rounded-full  ${
                                        source?.status === StatusEnum?.Fresh
                                          ? 'bg-[#087125]'
                                          : source?.status === StatusEnum?.Validated
                                            ? 'bg-[#E38023]'
                                            : source?.status === StatusEnum?.Unsuccessful
                                              ? 'bg-statusUnsuccessful'
                                              : 'bg-black'
                                        }`}
                                    // onClick={() => handleStatusClick(source?.id, source?.name, source?.status)}
                                    >
                                      {source?.status}
                                    </div>
                                  </td>
                                </>
                              ) : (
                                <></>
                              )}

                              <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                {' '}
                                {formatEtcToGmt(source?.created_at)}
                              </td>
                              <td className='p-10 border-r-1 border-tableBorder text-14 font-400 text-tableText'>
                                {' '}
                                {formatEtcToGmt(source?.updated_at)}
                              </td>

                              <td className='p-10 border-x-1 border-tableBorder text-14 font-400 text-tableText'>
                                <div className='flex items-center justify-center gap-16 '>
                                  <LightTooltip arrow title={content?.['tooltip_edit_source']} placement='top'>
                                    <div
                                      onClick={() => {
                                        handleEditChatClick(source.id);
                                      }}
                                      className={`p-0.5 cursor-pointer w-7 h-7 flex items-center justify-center bg-lightBlue hover:bg-baseDarkBlue rounded-md border border-borderLightestBlue hover:border-baseDarkBlue group disabled:bg-disabledGreyBtn ${
                                        isRefreshEnabled && 'border-disabledGreyBtn cursor-not-allowed'
                                        }`}
                                    >
                                      <EditLLMIcon className='fill-btnPrimary group-hover:fill-white hover:fill-white' />
                                    </div>
                                  </LightTooltip>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>

                  <DelModal id={sourceToDeleteId} deleteFun={removeSource} />
                </>
              ) : (
                <div className='w-full h-full flex items-center justify-center'>
                  <p>{content?.['no_match_found_with_search_query'] || 'No matches found'}</p>
                </div>
              )}
            </>
          ) : (
            <div className='w-full h-full flex items-center justify-center'>
              <p className='font-bold'>{content?.['empty_table'] || 'No data available'}</p>
            </div>
          )}
        </>
      )}
      <PaginationComponent
        data={sortedData}
        itemsPerPage={rowsPerPage}
        currentPage={page}
        onPageChange={(page) => setPage(page)}
        onItemsPerPageChange={(count) => {
          setRowsPerPage(count);
          setPage(1); // reset to first page
        }}
      />
    </div>
  );
};

export default ChatTable;
