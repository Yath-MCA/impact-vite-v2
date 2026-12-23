import { createSlice } from '@reduxjs/toolkit';

const editorSlice = createSlice({
  name: 'editor',
  initialState: {
    mode: 'ckeditor4',
    dirty: false,
    locked: false,
  },
  reducers: {
    setEditorMode(state, action) {
      state.mode = action.payload;
    },
    setEditorDirty(state, action) {
      state.dirty = action.payload;
    },
    setEditorLocked(state, action) {
      state.locked = action.payload;
    },
  },
});

export const { setEditorMode, setEditorDirty, setEditorLocked } =
  editorSlice.actions;
export default editorSlice.reducer;
