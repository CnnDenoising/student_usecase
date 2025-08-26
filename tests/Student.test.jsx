// import { render, screen } from "@testing-library/react";
// import Student from "../src/components/Student";


// const student={name:"alice",grade:"A"};
// describe('Student component',()=>{
//     it('renders student name and grade',()=>{
//         render(<Student student={student}/>);
//         const info=screen.getByTestId('student-info');
//         expect('info').toHaveTextContent('alice-A')
//     })
// })


import { render, screen } from '@testing-library/react';
import Student from '../src/components/Student';
import userEvent from '@testing-library/user-event';

const student = { name: 'Alice', grade: 'A' };

describe('Student Component', () => {

  it('renders student name,grade and button', () => {
    render(<Student student={student} />);
    const info = screen.getByTestId('student-info');
    expect(info).toHaveTextContent('Alice - A');
    
  });
  it('renders the button',()=>{
    render(<Student student={student}/>)
    const button=screen.getByRole('button', {name: /Mark Attendance/i})
    expect(button).toBeInTheDocument();
  })
  it('renders the status and the status change to present when button hits',async()=>{
    render(<Student student={student}/>)
    const absent=screen.getByText(/status:absent/i)
    expect(absent).toBeInTheDocument()

    const button=screen.getByRole('button', {name: /Mark Attendance/i})
    await userEvent.click(button)

    const present=screen.getByText(/status:present/i)
    expect(present).toBeInTheDocument()

    

  })

  

});