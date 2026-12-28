# 6. System Architecture and Technical Design

## 6.1 Architectural Approach

TraceIT will adopt a **Three-Tier Architecture** to separate its major operations into three layers:

- **Presentation Layer:** Handles user interactions.
- **Application Layer:** Processes requests and executes business logic.
- **Data Layer:** Stores and manages system data.

This architecture was selected to improve maintainability, scalability, security and flexibility. It also provides a simpler alternative to microservices while maintaining clear separation of responsibilities.

- **Proposed Architecture:** Three-Tier Architecture.
- **Backend Structure:** Modular Monolithic Architecture.
- **Code Organization:** MVC principles.

## 6.2 Architectural Layers

### 6.2.1 Presentation Layer

Handles the user interface, including item reporting, searching and submitting claims. It communicates with the backend through API requests.

**Technologies:** React.js and Tailwind CSS.

### 6.2.2 Application Layer

Processes requests, manages authentication, validates input and executes business logic such as item matching and claim verification.

**Technologies:** Node.js, Express.js, JWT and bcrypt.

### 6.2.3 Data Layer

Stores, retrieves and manages system information while maintaining relationships between users, items, reports and claims.

**Technology:** PostgreSQL.

## 6.3 Backend Components

- **Authentication:** Manages registration, login and password security.
- **User Management:** Handles user profiles, accounts and access roles.
- **Lost Item Management:** Creates and manages lost item reports.
- **Found Item Management:** Registers and manages found items.
- **Search and Matching:** Searches, filters and identifies possible item matches.
- **Claims and Verification:** Verifies ownership and manages claim approval or rejection.
- **Notifications:** Sends item match alerts and claim updates.
- **Return Management:** Tracks recovered and returned items.
- **Administration:** Manages users and monitors system activities.

## 6.4 Backend Request Processing

Requests will follow this process:

1. **Client Request:** User performs an action.
2. **Routes:** Direct requests to the appropriate endpoint.
3. **Middleware:** Handles authentication and validation.
4. **Controllers:** Coordinate requests.
5. **Services:** Execute business logic.
6. **Models:** Interact with the database.
7. **Database:** Stores or retrieves information.
8. **Response:** Returns results to the frontend.

## 6.5 Technology Stack and Justification

- **React.js:** Supports reusable and interactive frontend components.
- **Tailwind CSS:** Simplifies responsive interface development.
- **Node.js:** Allows JavaScript to be used across the application.
- **Express.js:** Simplifies REST API development.
- **PostgreSQL:** Supports relational data management and integrity.
- **JWT:** Provides token-based authentication.
- **bcrypt:** Securely hashes user passwords.

## 6.6 Database Design

The database will consist of the following main entities:

- Users
- Items
- Lost Reports
- Found Reports
- Claims
- Notifications
- Return Records

Primary and foreign keys will maintain relationships between entities, while database constraints will ensure data integrity.

## 6.7 Development and Implementation Steps

1. Define system requirements and user roles.
2. Design the database and relationships.
3. Set up the backend architecture.
4. Implement authentication and user management.
5. Develop lost and found item management.
6. Implement search and matching.
7. Develop claims and verification.
8. Implement notifications and return management.
9. Integrate the frontend and backend.
10. Test, debug and deploy the system.

## 6.8 Security and Technical Considerations

- Secure password hashing and authentication.
- Role-based access control.
- Input validation and sanitization.
- Secure API and database access.
- Protection of sensitive information.
- Error handling and logging.
- Performance and scalability.

## 6.9 Architecture Summary

The selected architecture provides a structured, secure and maintainable foundation for TraceIT. The frontend, backend and database will work together to support efficient item reporting, matching, verification and recovery.
