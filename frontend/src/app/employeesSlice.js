import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axiosInstance';

export const fetchEmployees = createAsyncThunk('employees/fetch', async ({ page = 1, limit = 10 } = {}) => {
    const res = await api.get(`/employees?page=${page}&limit=${limit}`);
    // console.log(res, "empresult")
    return res.data;
});

export const createEmployee = createAsyncThunk('employees/create', async (formData) => {
    // formData is FormData (multipart)
    const res = await api.post('/employees', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    return res.data;
});

export const updateEmployee = createAsyncThunk('employees/update', async ({ id, formData }) => {
    const res = await api.put(`/employees/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    return res.data;
});

export const deleteEmployee = createAsyncThunk('employees/delete', async (id) => {
    await api.delete(`/employees/${id}`);
    return id;
});

const slice = createSlice({
    name: 'employees',
    initialState: { data: [], meta: {}, loading: false },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchEmployees.fulfilled, (state, action) => {
            console.log(action, "empresult action")
            state.data = action.payload.employees;
            state.meta = { page: action.payload.page, total: action.payload.total, totalPages: action.payload.totalPages };
        });
        builder.addCase(createEmployee.fulfilled, (state, action) => {
            console.log(action, "actionaddemp")
            state.data.unshift(action.payload);
        });
        builder.addCase(updateEmployee.fulfilled, (state, action) => {
            state.data = state.data.map(e => e._id === action.payload._id ? action.payload : e);
        });
        builder.addCase(deleteEmployee.fulfilled, (state, action) => {
            state.data = state.data.filter(e => e._id !== action.payload);
        });
    }
});

export default slice.reducer;
