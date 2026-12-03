
# 6. System Architecture and Technical Design

## 6.1 Architectural Approach

- Identify the architectural pattern selected for TraceIT.
The architecture of TraceIT will be based upon a Three-Tier Architecure.
The layers seen in the architectural approach are:
- The Presentation Layer (Frontend)
- The Application Layer (API)
- The Data Layer (Database)

- Explain the selected architecture and why it is suitable.
This architectural design was seen as best suitable, due to it's ability to split the major operations required in TraceIT.
These separations will be seen in the frontend, API and the database.

- Discuss its benefits, including maintainability, scalability, security, and flexibility.
- Briefly compare it with alternative approaches.

**Proposed Architecture:** Three-Tier Architecture.

**Backend Structure:** Modular Monolithic Architecture.

**Code Organization:** MVC principles.

## 6.2 Architectural Layers

Identify the three layers and explain their responsibilities, interactions, and selected technologies.

### 6.2.1 Presentation Layer
- User interface and interactions.
- Communication with the backend.
- Selected technologies and justification.

### 6.2.2 Application Layer
- Request processing and business logic.
- Authentication, authorization, and validation.
- API management and backend operations.
- Selected technologies and justification.

### 6.2.3 Data Layer
- Data storage, retrieval, and management.
- Database structure and relationships.
- Data integrity and security.
- Selected technologies and justification.

## 6.3 Backend Components

Identify the major backend modules and explain their responsibilities.

| Component | Main Responsibilities |
|---|---|
| Authentication | Registration, login, password hashing, and authorization. |
| User Management | User profiles, account management, and access roles. |
| Lost Item Management | Creating, updating, and managing lost item reports. |
| Found Item Management | Registering and managing found item records. |
| Search and Matching | Searching, filtering, and matching lost and found items. |
| Claims and Verification | Ownership claims, verification, and approval or rejection. |
| Notifications | Item match alerts, claim updates, and system notifications. |
| Return Management | Tracking recovered items and recording returns. |
| Administration | User management, system monitoring, and administrative reports. |

## 6.4 Backend Request Processing

Explain how requests move through the backend.

1. **Client Request:** User initiates an action through the frontend.
2. **Routes:** Direct requests to the appropriate API endpoints.
3. **Middleware:** Handles authentication, authorization, and validation.
4. **Controllers:** Receive requests and coordinate operations.
5. **Services:** Execute business logic and system operations.
6. **Models:** Handle database interactions.
7. **Database:** Stores, retrieves, and updates information.
8. **Response:** Returns results to the frontend.

## 6.5 Technology Stack and Justification

Identify the technologies selected for development, their purposes, and reasons for choosing them over relevant alternatives.

| Technology | Purpose | Justification |
|---|---|---|
| React.js | Frontend | Reusable components and interactive interfaces. |
| Tailwind CSS | Styling | Efficient and responsive interface development. |
| Node.js | Backend runtime | Supports JavaScript across the application. |
| Express.js | Backend framework | Lightweight REST API development. |
| PostgreSQL | Database | Relational data management and integrity. |
| JWT | Authentication | Token-based authentication. |
| bcrypt | Security | Secure password hashing. |

## 6.6 Database Design

Explain the database structure and how information is connected.

**Main Entities:**
- Users
- Items
- Lost Reports
- Found Reports
- Claims
- Notifications
- Return Records

**Design Considerations:**
- Entity relationships.
- Primary and foreign keys.
- Database constraints.
- Data integrity and access restrictions.

## 6.7 Development and Implementation Steps

Outline the order in which the system will be developed.

1. Define requirements and user roles.
2. Design the database and relationships.
3. Set up the backend architecture.
4. Implement authentication and user management.
5. Develop lost and found item management.
6. Implement search and matching.
7. Develop claims and verification.
8. Implement notifications and return management.
9. Integrate frontend and backend.
10. Test, debug, and deploy the system.

## 6.8 Security and Technical Considerations

Identify the measures and constraints affecting system security and reliability.

- Password hashing and secure authentication.
- Role-based access control.
- Input validation and sanitization.
- Secure API and database access.
- Protection of sensitive information.
- Error handling and logging.
- Hosting, performance, and scalability considerations.

## 6.9 Architecture Summary

Summarize the selected architecture, its layers, backend components, technology stack, and how they work together to achieve TraceIT's objectives.
