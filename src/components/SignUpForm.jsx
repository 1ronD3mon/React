import { Card, CardContent, Typography, Box, TextField, Button } from '@mui/material';

export default function SignUpForm() {
  return (
    <Card sx={{ maxWidth: 400, margin: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Sign Up
        </Typography>
        <Box component="form">
          <TextField fullWidth label="Full Name" margin="normal" />
          <TextField fullWidth label="Email" type="email" margin="normal" />
          <TextField fullWidth label="Password" type="password" margin="normal" />
          <TextField fullWidth label="Confirm Password" type="password" margin="normal" />
          <Button variant="contained" color="success" type="submit" sx={{ mt: 2 }}>
            Create Account
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}