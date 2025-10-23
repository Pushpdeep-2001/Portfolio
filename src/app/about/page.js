'use client';
import { Container, Card } from 'react-bootstrap';

export default function AboutPage() {
  return (
    <Container className="mt-5">
      <Card>
        <Card.Body>
          <Card.Title>About Me</Card.Title>
          <Card.Text>
            This is the about page. Here you can write a detailed summary
            about your skills, experience, and education.
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
}