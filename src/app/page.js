'use client';

// Import components
import { Button, Container, Alert } from 'react-bootstrap';

export default function Home() {
  return (
    <Container className="mt-5">
      <Alert variant="success">
        <h1>Welcome to My Portfolio</h1>
      </Alert>
      <p>This site is built with Next.js and React-Bootstrap!</p>
      <Button variant="primary" onClick={() => alert('Clicked!')}>
        Click Me
      </Button>
    </Container>
  );
}