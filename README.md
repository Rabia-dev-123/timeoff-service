# Time-Off Microservice

## Overview
This project is a backend microservice for managing employee time-off requests. It allows employees to request leave and managers to approve or reject requests while ensuring balance validation through a mock HCM system.

---

## Tech Stack
- NestJS
- TypeORM
- SQLite
- Jest

---

## Features
- Create time-off requests
- Validate required fields and date ranges
- Calculate leave duration
- Check leave balance using mock HCM
- Approve and reject requests
- Prevent duplicate actions
- Handle errors using HTTP exceptions

---

## API Endpoints

POST /requests  
Create a new request

GET /requests  
Get all requests

PATCH /requests/approve/:id  
Approve a request

PATCH /requests/reject/:id  
Reject a request

---

## Setup Instructions

Install dependencies:
npm install

Run the project:
npm run start

Server runs on:
http://localhost:3000

---

## Testing

Run tests:
npm run test

Includes:
- Unit tests
- End-to-end tests
- Mock HCM testing

---

## Notes
- HCM is treated as the source of truth
- A mock service is used to simulate HCM behavior
- Validation is implemented to handle incorrect data
- The system follows a modular structure for better organization