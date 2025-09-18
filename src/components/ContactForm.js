import React, { useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission (e.g., send to API or email)
    alert('Message sent!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 400, mx: 'auto' }}>
      <Typography variant="h6" gutterBottom>Contact Us</Typography>
      <TextField label="Name" name="name" value={form.name} onChange={handleChange} required />
      <TextField label="Email" name="email" value={form.email} onChange={handleChange} required type="email" />
      <TextField label="Message" name="message" value={form.message} onChange={handleChange} required multiline rows={4} />
      <Button type="submit" variant="contained" color="primary">Send</Button>
    </Box>
  );
};

export default ContactForm; 