
import { render, screen } from "@testing-library/react";
import Header from "../src/components/Header";


describe('Header component',()=>{
    it('renders the appbar with title',()=>{
        render(<Header/>)
        const title=screen.getByText(/students dashboard/i)
        expect(title).toBeInTheDocument()
    })
})