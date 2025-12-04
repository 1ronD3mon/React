import { Typography, Box } from '@mui/material';

export default function Footer() {
  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 3, mt: 5, textAlign: 'center' }}>
      <Typography variant="body1">
        © {new Date().getFullYear()} Created by Andre Z. Pangandoyon
      </Typography>
    </Box>
  );
}