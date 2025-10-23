// src/components/Header.js
'use client'; // This is required for interactive components like the Navbar toggle

import { Navbar, Nav, Container } from 'react-bootstrap';
import Link from 'next/link'; // Use Next.js Link for fast, client-side navigation

export default function Header() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
      <Container>
        {/* Use 'as={Link}' to make the Bootstrap component behave like a Next.js Link */}
        <Navbar.Brand as={Link} href="/">
          My Portfolio
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} href="/">Home</Nav.Link>
            <Nav.Link as={Link} href="/about">About</Nav.Link>
            <Nav.Link as={Link} href="/contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}