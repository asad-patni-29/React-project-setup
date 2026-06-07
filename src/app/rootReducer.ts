/**
 * Root Reducer
 * Combines all slice reducers
 */

import { combineReducers } from '@reduxjs/toolkit';
import exampleReducer from '@/redux/example/exampleSlice';

const rootReducer = combineReducers({
  example: exampleReducer,
});

export default rootReducer;
