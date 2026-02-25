import { useState } from 'react';
import { softwareDeveloperList } from './data';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import IconButton from '@mui/material/IconButton';

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  // Safety check
  if (!softwareDeveloperList || softwareDeveloperList.length === 0) {
    return <Typography sx={{ p: 4, textAlign: 'center' }}>Loading data...</Typography>;
  }

  const hasNext = index < softwareDeveloperList.length - 1;

  function handleNextClick() {
    if (hasNext) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
    setExpanded(false); 
  }

  function handleBackClick() {
    if (index === 0) {
      setIndex(softwareDeveloperList.length - 1);
    } else {
      setIndex(index - 1);
    }
    setExpanded(false); 
  }

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  let softwareDeveloper = softwareDeveloperList[index];

  return (
    // Requirement 5: Responsive Layout using Container
    <Container maxWidth="sm" sx={{ py: 4 }}>
      
      {/* Requirement 2: Category-Based Heading & Identification */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Software Developers
        </Typography>
        
        {/* Requirement 2: ID details using a Paper component */}
        <Paper elevation={2} sx={{ display: 'inline-block', p: 2, textAlign: 'left', bgcolor: '#f8f9fa' }}>
          <Typography variant="body1"><strong>Name:</strong> Marcus Noel L. Capulong</Typography>
          <Typography variant="body1"><strong>Subject:</strong> C-PEITEL3</Typography>
          <Typography variant="body1"><strong>Section:</strong> BSIT-3B</Typography>
        </Paper>
      </Box>

      {/* Requirement 4: Dynamic Display using MUI Card */}
      <Card variant="outlined" sx={{ maxWidth: 600, margin: 'auto', boxShadow: 3 }}>
        
        {/* Requirement 4: Navigation (Next/Prev with looping) */}
        <CardActions disableSpacing sx={{ justifyContent: 'center', pt: 2 }}>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" onClick={handleBackClick}>
              Back
            </Button>
            <Button variant="contained" onClick={handleNextClick}>
              Next
            </Button>
          </Stack>
        </CardActions>
        
        <CardMedia
          component="img"
          height="300"
          sx={{ padding: "1em", objectFit: "contain" }}
          image={softwareDeveloper.url}
          alt={softwareDeveloper.alt}
        />
        
        <CardContent sx={{ textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            {softwareDeveloper.name}
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {index + 1} of {softwareDeveloperList.length}
          </Typography>
        </CardContent>

        {/* Requirement 4: Togglable Info (Collapse & IconButton) */}
        <CardActions disableSpacing>
          <IconButton 
            onClick={handleExpandClick}
            aria-expanded={expanded}
            aria-label="show more"
            sx={{ 
              margin: 'auto', 
              transition: 'transform 0.3s',
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)'
            }}
          >
            <ExpandMoreIcon sx={{ fontSize: 40 }}/>
          </IconButton>
        </CardActions>
        
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <CardContent>
            <Typography sx={{ marginBottom: 2, textAlign: 'justify' }}>
              {softwareDeveloper.description}
            </Typography>
          </CardContent>
        </Collapse>
      </Card>
      
    </Container>
  );
}