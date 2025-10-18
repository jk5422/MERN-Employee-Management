import React, { useEffect, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import store from './app/store';
import { fetchDepartments, createDepartment } from './app/departmentsSlice';
import { fetchEmployees, createEmployee, updateEmployee, deleteEmployee } from './app/employeesSlice';
import { Container, Paper, Typography, Grid } from '@mui/material';
import DepartmentForm from './components/DepartmentForm';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';

function Main() {
  const dispatch = useDispatch();
  const departments = useSelector(s => s.departments.data);
  const employees = useSelector(s => s.employees.data);
  const [editEmployee, setEditEmployee] = useState(null);

  useEffect(() => {
    dispatch(fetchDepartments({ page: 1, limit: 100 }));
    dispatch(fetchEmployees({ page: 1, limit: 50 }));
  }, [dispatch]);

  const handleCreateDepartment = async (data) => {
    await dispatch(createDepartment(data));
  };

  const handleCreateEmployee = async (formData) => {
    await dispatch(createEmployee(formData));
    dispatch(fetchEmployees({ page: 1, limit: 50 }));
  };

  const handleUpdateEmployee = async (formData) => {
    await dispatch(updateEmployee({ id: editEmployee._id, formData }));
    setEditEmployee(null);
    dispatch(fetchEmployees({ page: 1, limit: 50 }));
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete employee?')) return;
    await dispatch(deleteEmployee(id));
    dispatch(fetchEmployees({ page: 1, limit: 50 }));
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6">Add Department</Typography>
        <DepartmentForm onSubmit={handleCreateDepartment} />
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6">Add Employee</Typography>
        <EmployeeForm departments={departments} onSubmit={handleCreateEmployee} />
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Employees</Typography>
        <EmployeeTable rows={employees} onEdit={(row) => setEditEmployee(row)} onDelete={handleDelete} />
      </Paper>

      {/* Edit modal or inline form */}
      {editEmployee && (
        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography>Edit Employee</Typography>
          <EmployeeForm defaultValues={{
            name: editEmployee.name,
            email: editEmployee.email,
            contact: editEmployee.contact,
            department: editEmployee.department?._id
          }} departments={departments} onSubmit={handleUpdateEmployee} />
          <button onClick={() => setEditEmployee(null)}>Cancel</button>
        </Paper>
      )}
    </Container>
  );
}

export default function App() {
  return (<Provider store={store}><Main /></Provider>);
}
