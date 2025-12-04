import { Card, CardContent, Typography, Box, TextField, Button } from '@mui/material';

export default function LoginForm() {
  return (
    <Card sx={{ maxWidth: 400, margin: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Login
        </Typography>
        <Box component="form">
          <TextField fullWidth label="Username" margin="normal" />
          <TextField fullWidth type="password" label="Password" margin="normal" />
          <Button variant="contained" color="primary" type="submit" sx={{ mt: 2 }}>
            Login
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}