import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { joiResolver } from '@hookform/resolvers/joi';
import Joi from 'joi';
import { TextField, Button, Grid, MenuItem, Avatar } from '@mui/material';

const schema = Joi.object({
    name: Joi.string().min(2).max(100).required().label('Name'),
    email: Joi.string().email({ tlds: { allow: false } }).required().label('Email'),
    contact: Joi.string().min(6).max(20).required().label('Contact'),
    department: Joi.string().required().label('Department')
    // photo will be validated separately (file)
});

export default function EmployeeForm({ defaultValues = {}, departments = [], onSubmit }) {
    const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
        defaultValues: { name: '', email: '', contact: '', department: '', photo: null, ...defaultValues },
        // resolver: joiResolver(schema)
    });

    const photo = watch('photo');

    return (
        <form onSubmit={handleSubmit((data) => {
            // convert to FormData for multipart
            const formData = new FormData();
            formData.append('name', data.name);
            formData.append('email', data.email);
            formData.append('contact', data.contact);
            formData.append('department', data.department);
            if (data.photo && data.photo.length) formData.append('photo', data.photo[0]);
            onSubmit(formData);
        })}>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                    <Controller name="name" control={control} render={({ field }) =>
                        <TextField {...field} label="Name" fullWidth error={!!errors.name} helperText={errors.name?.message} />
                    } />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <Controller name="email" control={control} render={({ field }) =>
                        <TextField {...field} label="Email" fullWidth error={!!errors.email} helperText={errors.email?.message} />
                    } />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <Controller name="contact" control={control} render={({ field }) =>
                        <TextField {...field} label="Contact" fullWidth error={!!errors.contact} helperText={errors.contact?.message} />
                    } />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Controller name="department" control={control} render={({ field }) =>
                        <TextField select label="Department" fullWidth {...field} error={!!errors.department} helperText={errors.department?.message}>
                            {departments.map(d => <MenuItem key={d._id} value={d._id}>{d.name}</MenuItem>)}
                        </TextField>
                    } />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <input
                        accept="image/*"
                        id="photo-input"
                        type="file"
                        onChange={(e) => setValue('photo', e.target.files)}
                        style={{ display: 'block' }}
                    />
                    { /* optional preview */}
                    {photo && photo.length ? <Avatar alt="preview" src={URL.createObjectURL(photo[0])} sx={{ width: 56, height: 56 }} /> : null}
                </Grid>

                <Grid item xs={12}>
                    <Button variant="contained" type="submit">Save</Button>
                </Grid>
            </Grid>
        </form>
    );
}
