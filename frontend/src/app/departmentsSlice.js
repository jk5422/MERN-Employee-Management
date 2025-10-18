import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axiosInstance';

export const fetchDepartments = createAsyncThunk('departments/fetch', async ({ page = 1, limit = 100 } = {}) => {
    const res = await api.get(`/departments?page=${page}&limit=${limit}`);
    return res.data;
});

export const createDepartment = createAsyncThunk('departments/create', async (payload) => {
    const res = await api.post('/departments', payload);
    return res.data;
});

const slice = createSlice({
    name: 'departments',
    initialState: { data: [], loading: false, meta: {} },
    extraReducers: (builder) => {
        builder.addCase(fetchDepartments.fulfilled, (state, action) => {
            state.data = action.payload.departments;
            state.meta = { page: action.payload.page, total: action.payload.total, totalPages: action.payload.totalPages };
        });
        builder.addCase(createDepartment.fulfilled, (state, action) => {
            state.data.unshift(action.payload);
        });
    }
});

export default slice.reducer;
