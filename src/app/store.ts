import { configureStore } from '@reduxjs/toolkit';

import searchResultsReducer from '@/state/search-results-slice';

export const store = configureStore({
  // Pass in the root reducer setup as the `reducer` argument
  reducer: {
    searchResults: searchResultsReducer
  }
});

// Infer the type of `store`
export type AppStore = typeof store;
// Infer the `AppDispatch` type from the store itself
export type AppDispatch = typeof store.dispatch;
// Same for the `RootState` type
export type RootState = ReturnType<typeof store.getState>;
