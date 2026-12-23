import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    activeDialog: null,
    globalLoading: false,
  },
  reducers: {
    openDialog(state, action) {
      state.activeDialog = action.payload;
    },
    closeDialog(state) {
      state.activeDialog = null;
    },
    setGlobalLoading(state, action) {
      state.globalLoading = action.payload;
    },
  },
});

export const { openDialog, closeDialog, setGlobalLoading } = uiSlice.actions;
export default uiSlice.reducer;
