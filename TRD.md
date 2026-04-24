# Time-Off Microservice - Technical Requirement Document

## 1. Problem Statement
Employees request time off through the ReadyOn system, but the actual leave balance is maintained in an external HCM system. The main problem is to keep both systems consistent and ensure that requests are valid based on the latest balance.

The system must also handle cases where the HCM updates balances independently, such as yearly refresh or additional leave credits.

---

## 2. System Design
The system is designed as a backend microservice using NestJS with a modular structure.

Main modules:
- Requests Module: Handles creation and lifecycle of time-off requests
- HCM Module: Simulates external HCM system
- Database: SQLite used to store request data

Flow:
1. Employee submits a time-off request
2. System validates input fields and date range
3. System checks available balance from HCM
4. Request is saved with pending status
5. Manager approves or rejects the request
6. Request status is updated accordingly

The design follows separation of concerns where each module handles its own responsibility.

---

## 3. API Design

POST /requests  
Create a new time-off request

GET /requests  
Retrieve all requests

PATCH /requests/approve/:id  
Approve a request

PATCH /requests/reject/:id  
Reject a request

---

## 4. Challenges

- Keeping balance consistent with external HCM system
- Handling updates coming from multiple systems
- Validating date ranges correctly
- Preventing duplicate approvals or invalid actions
- Managing incomplete or incorrect input data

---

## 5. Solution Approach

- Implemented input validation to ensure required fields are present
- Calculated leave duration based on start and end dates
- Used a mock HCM service to simulate external balance checks
- Applied defensive programming to handle invalid scenarios
- Managed request lifecycle using status field (pending, approved, rejected)
- Prevented repeated approval or rejection actions
- Used modular architecture for clean and maintainable code

---

## 6. Alternatives Considered

- Direct integration with real HCM API instead of mock service
- Using a more advanced database like PostgreSQL instead of SQLite
- Skipping validation and relying fully on HCM responses

The current approach was chosen to keep the system simple, testable, and easy to understand.

---

## 7. Testing Strategy

- Unit tests were written for services and controllers
- End-to-end tests were used to validate full API behavior
- Tested valid and invalid inputs
- Covered edge cases such as incorrect dates and duplicate actions
- Mock HCM service was used to simulate external system behavior

The testing ensures that the system is reliable and can handle different scenarios.