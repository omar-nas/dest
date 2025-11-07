import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import color from '../../assets/styles/color';

function AppNavbar() {
  return (
    <>
       <Navbar style={{ backgroundColor: color.tertiary }}  data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="/">Navbar with text</Navbar.Brand>
          <Navbar.Toggle />
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/NewsPage">News</Nav.Link>
          </Nav>
          <Navbar.Collapse className="justify-content-end">
            <Navbar.Text>
              Signed in as: <a href="#login">Mark Otto</a>
            </Navbar.Text>
          </Navbar.Collapse>
        </Container>
    </Navbar>
    </>
  )
}

export default AppNavbar;