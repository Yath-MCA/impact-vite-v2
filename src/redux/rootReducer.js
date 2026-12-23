import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import gridConfigReducer from './slices/gridConfigSlice';
import editorReducer from './slices/editorSlice';
import workflowReducer from './slices/workflowSlice';
import uiReducer from './slices/uiSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  gridConfig: gridConfigReducer,
  editor: editorReducer,
  workflow: workflowReducer,
  ui: uiReducer,
});
