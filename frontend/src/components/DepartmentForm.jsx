import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { joiResolver } from '@hookform/resolvers/joi';
import Joi from 'joi';
import { TextField, Button, Grid } from '@mui/material';

const schema = Joi.object({ name: Joi.string().min(2).max(50).required().label('Department Name') });

export default function DepartmentForm({ onSubmit }) {
    const { control, handleSubmit, formState: { errors } } = useForm({ defaultValues: { name: '' }, resolver: joiResolver(schema) });

    return (
        <form onSubmit={handleSubmit((data) => onSubmit(data))}>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={8}>
                    <Controller name="name" control={control} render={({ field }) =>
                        <TextField {...field} label="Department Name" fullWidth error={!!errors.name} helperText={errors.name?.message} />
                    } />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <Button variant="contained" type="submit" sx={{ height: '100%' }}>Add Department</Button>
                </Grid>
            </Grid>
        </form>
    );
}
