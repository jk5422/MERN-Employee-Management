import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Avatar, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function EmployeeTable({ rows, onEdit, onDelete }) {
    const columns = [
        {
            field: 'photourl', headerName: 'Photo', width: 100, renderCell: (params) => (
                <Avatar src={params.value ? `http://localhost:5000${params.value}` : ''} sx={{ width: 40, height: 40 }} />
            )
        },
        { field: 'name', headerName: 'Name', width: 180 },
        { field: 'email', headerName: 'Email', width: 220 },
        { field: 'contact', headerName: 'Contact', width: 150 },
        { field: 'departmentName', headerName: 'Department', width: 160 },
        {
            field: 'actions', headerName: 'Actions', width: 120, sortable: false, renderCell: (params) => (
                <>
                    <IconButton onClick={() => onEdit(params.row)} size="small"><EditIcon /></IconButton>
                    <IconButton onClick={() => onDelete(params.row._id)} size="small"><DeleteIcon /></IconButton>
                </>
            )
        }
    ];

    // rows should include departmentName field (employee.department.name)
    const formattedRows = rows?.map(r => ({ ...r, id: r._id || Math.random(), departmentName: r.department?.name || '' }));

    return (
        <div style={{ height: 500, width: '100%' }}>
            <DataGrid rows={formattedRows} columns={columns} pageSize={10} rowsPerPageOptions={[5, 10, 25]} />
        </div>
    );
}
