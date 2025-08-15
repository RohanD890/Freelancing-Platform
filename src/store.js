import { configureStore, createSlice } from '@reduxjs/toolkit';
import authReducer from './store/slices/authSlice';
import jobReducer from './store/slices/jobSlice';
import messageReducer from './store/slices/messageSlice';

// Create a simple app slice with initial state
const appSlice = createSlice({
  name: 'app',
  initialState: {
    loading: false,
    error: null,
    notification: null
  },
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setNotification: (state, action) => {
      state.notification = action.payload;
    },
    clearNotification: (state) => {
      state.notification = null;
    }
  }
});

// Export actions
export const { setLoading, setError, setNotification, clearNotification } = appSlice.actions;

// Configure the store with our reducer
const store = configureStore({
  reducer: {
    app: appSlice.reducer,
    auth: authReducer,
    jobs: jobReducer,
    messages: messageReducer
  },
});

export default store;
