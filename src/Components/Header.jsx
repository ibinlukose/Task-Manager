import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Tooltip } from '@mui/material';
import { Link } from 'react-router-dom';


function Header() {
  return (

     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <img width={'50px'} style={{borderRadius:'50%'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREw1YHX5eKoVrHSEM-VdsMtC-1zXkg4tlOSpcF5qjomQ&s=10" alt="" />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link to={'/'} className='text-light text-decoration-none '>Task Manager</Link>  
          </Typography>
          <Link to={'/tasks'} className='text-white text-decoration:none btn mx-2 fs-6'>Add Tasks</Link>
          <Link to={'/view'} className='text-white text-decoration:none btn mx-2 fs-6'>View Tasks</Link>
          <Tooltip title={"Task Manager is designed to simplify your daily workflow, providing a centralized hub where you can effortlessly capture tasks, prioritize your daily goals, and manage deadlines with precision. By blending intuitive design with powerful organization tools, it eliminates clutter, helping you stay focused, reduce stress, and consistently achieve your peak productivity."} > <Button color="inherit">About Us</Button></Tooltip>
         
        </Toolbar>
      </AppBar>
    </Box>
        
    
  )
}

export default Header
