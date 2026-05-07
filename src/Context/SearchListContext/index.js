import React, { useReducer, useMemo } from 'react';
import PropTypes from 'prop-types';

const initialState = [];

const initialContext = [{ ...initialState }, () => { }];

export const SearchListContext = React.createContext(initialContext);

const updater = (state, update) => {
  try {
    // Ensure update is an array before spreading
    const safeUpdate = Array.isArray(update) ? update : [];
    return [...safeUpdate];
  } catch (error) {
    console.error('Error in SearchListContext updater:', error);
    return [];
  }
};

export function SearchListProvider(props) {
  const [searchListState, updateSearchListState] = useReducer(
    updater,
    initialState
  );

  const value = useMemo(
    () => [searchListState, updateSearchListState],
    [searchListState]
  );

  return (
    <SearchListContext.Provider value={value}>
      {props.children}
    </SearchListContext.Provider>
  );
}

SearchListProvider.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};
