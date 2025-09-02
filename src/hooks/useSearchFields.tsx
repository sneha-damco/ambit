import React, { useEffect, useState } from 'react';
import { Query } from '../pages/Chatbot';
import { countWords } from '../utils/countWords';

type useSearchFieldsProps = {
  originalArr?: Array<any>;
};

function useSearchFields(props: useSearchFieldsProps) {
  const { originalArr = [] } = props;
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(originalArr);
  const [resultsCount, setResultsCount] = useState(0);
  const [searchFields, setSearchFields] = useState<Array<string>>([]);

  const handleOnChange = ({
    event,
    fields = [],
  }: {
    event: React.ChangeEvent<HTMLInputElement>;
    fields: Array<string>;
  }) => {
    const searchQuery = event.target.value;
    setQuery(searchQuery);
    setSearchFields(fields);

    const regex = new RegExp(searchQuery, 'i');
    const filteredResults = originalArr.filter((file) => fields.some((key) => regex.test(file[key])));

    let resultsMatched = 0;
    filteredResults?.forEach((result: Query) => {
      if (regex.test(result?.content)) {
        resultsMatched += countWords(result?.content, searchQuery);
      }
    });

    setResultsCount(resultsMatched);
    setResult(searchQuery?.length > 0 ? filteredResults : originalArr);
  };

  // Sync with originalArr if it changes (like from Redux)
  useEffect(() => {
    if (query) {
      // Re-apply search if query exists
      const regex = new RegExp(query, 'i');
      const filteredResults = originalArr.filter((file) => searchFields.some((key) => regex.test(file[key])));
      setResult(filteredResults);
    } else {
      setResult(originalArr);
    }
  }, [originalArr]);

  return {
    result,
    searchQuery: query,
    onChange: handleOnChange,
    setResult,
    resultsCount,
    setQuery,
  };
}

export default useSearchFields;
