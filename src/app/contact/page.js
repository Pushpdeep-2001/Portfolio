// src/app/contact/page.js

// Use this if you chose Method 1 (react-bootstrap)
'use client';
import { Container, Form, Button } from 'react-bootstrap';

export default function ContactPage() {
  return (
    <Container className="mt-5">
      <h1>Contact Me</h1>
      <p>You can reach me via this form.</p>
      <Form>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicMessage">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={3} />
        </Form.Group>

        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </Container>
  );
}