import { configureStore } from '@reduxjs/toolkit';
import departmentsReducer from './departmentsSlice';
import employeesReducer from './employeesSlice';

export default configureStore({
    reducer: {
        departments: departmentsReducer,
        employees: employeesReducer,
    }
});
