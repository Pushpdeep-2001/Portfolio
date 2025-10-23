// src/components/Footer.js
'use client'; // Good practice to use client components if you use react-bootstrap components
import { Container } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="py-4 mt-5 bg-light">
      <Container className="text-center">
        <p className="mb-0">
          &copy; {new Date().getFullYear()} My Portfolio. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
}