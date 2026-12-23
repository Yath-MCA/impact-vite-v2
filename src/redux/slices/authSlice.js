import { createSlice } from '@reduxjs/toolkit';
import { ROLES } from '../../config/roles';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: { name: 'Local Developer', role: ROLES.ADMIN },
    sessionId: null,
  },
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
    },
    clearUser(state) {
      state.user = null;
      state.sessionId = null;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
