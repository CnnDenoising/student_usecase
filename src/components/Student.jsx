import React, { useState } from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
const Student = ({student}) => {
  const[status,setStatus]=useState("Absent")

  const changeStatus=()=>{
    setStatus("Present")

  }

  return (
     <Card sx={{ margin: 1 }}>
      <CardContent>
        <Typography data-testid="student-info">
          {student.name} - {student.grade}
          <p>status:{status}</p>
        </Typography>
         <Button variant="contained" onClick={changeStatus} >Mark Attendance</Button>
      </CardContent>
      
    </Card>
  )
}

export default Student