import { Container, Typography, Box, Chip, Avatar, Paper, Grid } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import CodeIcon from '@mui/icons-material/Code';

export default function BioNote() {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* PROFILE PHOTO */}
      <Box textAlign="center" mb={6}>
        <Avatar
          src="/240891489_576467793538247_3488458568978852591_n.jpg"       
          alt="Your Name"
          sx={{ width: 180, height: 180, mx: 'auto', mb: 3, border: '5px solid #fff', boxShadow: 3 }}
        />
        <Typography variant="h3" fontWeight="bold">Andre Z, Pangandoyon</Typography>
        <Typography variant="h6" color="text.secondary">Full Stack Developer | UI/UX Enthusiast</Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Paper elevation={4} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>About Me</Typography>
            <Typography>Passionate developer with hands-on experience in React, Node.js, and modern web technologies. I love creating clean, beautiful, and functional applications.</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}><SchoolIcon sx={{ mr: 1 }} /> <strong>Education:</strong> B.S. Information Technology</Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}><WorkIcon sx={{ mr: 1 }} /> <strong>Experience:</strong> Backend Developer Intern</Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom><CodeIcon sx={{ mr: 1 }} /> Skills</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {['React', 'JavaScript', 'HTML/CSS', 'Material UI', 'Git', 'Node.js'].map(s => (
                <Chip key={s} label={s} color="primary" />
              ))}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Featured Projects</Typography>
            <ul>
              <li>Group E-Commerce Website</li>
              <li>Task Management App</li>
              <li>Real-time Chat Application</li>
            </ul>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}