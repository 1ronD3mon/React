import { useState } from 'react';
import { AppBar, Toolbar, Typography, Tabs, Tab, Box, Container, CssBaseline } from '@mui/material';
import Car from './components/Car';
import FormContainer from './components/FormContainer';
import Header from './components/Header';
import Footer from './components/Footer';
import BioNote from './components/BioNote';

function App() {
  const [tab, setTab] = useState(3); // Start on BioNote

  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            React Challenges + Final BioNote
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Tabs value={tab} onChange={(e, v) => setTab(v)} centered sx={{ mb: 4 }}>
          <Tab label="Challenge 1" />
          <Tab label="Challenge 2" />
          <Tab label="Challenge 3" />
          <Tab label="Final: My BioNote" />
        </Tabs>

        {tab === 0 && <Box textAlign="center" py={8}><Car /><FormContainer /></Box>}
        {tab === 1 && <Box display="flex" justifyContent="center" py={8}><FormContainer /></Box>}
        {tab === 2 && <><Header /><Box py={20} textAlign="center"><Typography variant="h4">Header & Footer Demo</Typography></Box><Footer /></>}
        {tab === 3 && <><BioNote /><Footer /></>}
      </Container>
    </>
  );
}

export default App;