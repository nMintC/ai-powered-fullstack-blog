# AI-Powered Full Stack Blog Application

A full-stack blogging platform built with React, Node.js, Express and MongoDB. The application supports blog publishing, content management, image uploads, newsletter subscriptions and AI-assisted article generation using Google Gemini.

## Overview

This project was developed to explore the integration of modern web development technologies with AI-assisted content creation. The platform allows administrators to create and manage blog posts while providing tools that help streamline the writing process.

The application follows a client-server architecture and includes authentication, content management, search functionality, image hosting and email notification services.

## Features

### Blog Management

- Create, edit and delete blog posts
- Rich text editor integration
- Category-based content organization
- Blog search and filtering
- Blog publishing workflow

### AI-Assisted Content Creation

- Generate article drafts using Google Gemini
- Support custom prompts for content generation
- Reduce manual effort during content creation

### Administration

- JWT-based authentication
- Admin dashboard
- Blog moderation tools
- Comment management
- Subscriber management

### Media & Communication

- Image upload and hosting through ImageKit
- Newsletter subscription system
- Email notifications using Brevo

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### External Services

- Google Gemini API
- ImageKit
- Brevo
- Swagger

## System Architecture

```text
Client (React)
        |
        v
Express REST API
        |
        +-- MongoDB
        +-- Google Gemini
        +-- ImageKit
        +-- Brevo
```

## My Contributions

### Frontend

- Developed reusable UI components using React and Tailwind CSS.
- Implemented blog browsing, filtering and content display features.
- Integrated frontend pages with backend APIs.
- Managed application state using Context API.

### Backend

- Developed RESTful APIs using Express.js.
- Designed MongoDB schemas and data models.
- Implemented JWT authentication and role-based authorization.
- Integrated Google Gemini for AI-assisted content generation.
- Configured ImageKit for image management.
- Developed subscriber and email notification features.

## Project Structure

```text
configs/
controllers/
middleware/
models/
routes/
scripts/
uploads/
utils/

server.js
package.json
```

## Installation

### Backend

```bash
npm install
npm run server
```

### Frontend

```bash
npm install
npm run dev
```

## Future Improvements

- User authentication for public users
- AI-assisted content summarization
- Advanced recommendation system
- Improved analytics dashboard
- Deployment automation

## License

MIT License
