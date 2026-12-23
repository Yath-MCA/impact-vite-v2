import { createSlice } from '@reduxjs/toolkit';
import { WORKFLOW_STATES } from '../../config/workflowStates';

const workflowSlice = createSlice({
  name: 'workflow',
  initialState: {
    currentState: WORKFLOW_STATES.DRAFT,
    pendingTransition: null,
  },
  reducers: {
    setWorkflowState(state, action) {
      state.currentState = action.payload;
    },
    setPendingTransition(state, action) {
      state.pendingTransition = action.payload;
    },
  },
});

export const { setWorkflowState, setPendingTransition } = workflowSlice.actions;
export default workflowSlice.reducer;
