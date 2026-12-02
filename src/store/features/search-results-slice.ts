import {
  // createEntityAdapter,
  // EntityState,
  createSlice,
  // createAsyncThunk,
  // createSelector,
  // nanoid,
  PayloadAction
} from '@reduxjs/toolkit';

// import type { RootState } from '@/app/store';
// import { createAppAsyncThunk } from '@/app/withTypes';

/////////////////////////////////////////////
// type definitions
/////////////////////////////////////////////
export interface SearchResultsDisplayType {
  name: string;
  pledgeClass: string;
  year: string;
}

/////////////////////////////////////////////
// API call definitions
/////////////////////////////////////////////

/////////////////////////////////////////////
// main slice definition
/////////////////////////////////////////////
const initialState: SearchResultsDisplayType[] = []

const searchResultsSlice = createSlice({
  name: 'searchResults',
  initialState,
  reducers: {
    searchResultsUpdated(
      state,
      action: PayloadAction<SearchResultsDisplayType>
    ) {

    }
  },
  extraReducers(builder) {}
});

/////////////////////////////////////////////
// exports
/////////////////////////////////////////////
// actions

// selectors

// default
export default searchResultsSlice.reducer;
