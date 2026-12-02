import { configureStore } from '@reduxjs/toolkit';

import searchResultsReducer from '@/store/features/search-results-slice';

export const makeStore = () => configureStore({
  // Pass in the root reducer setup as the `reducer` argument
  reducer: {
    searchResults: searchResultsReducer
  }
});

// Infer the type of `makeStore`
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `AppDispatch` type from the store itself
export type AppDispatch = AppStore['dispatch'];
// Same for the `RootState` type
export type RootState = ReturnType<AppStore['getState']>;
