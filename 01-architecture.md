# 6. System Architecture and Technical Design

## 6.1 Architectural Approach

TraceIT will adopt a **Three-Tier Architecture** to separate its major operations into three layers: Presentation, Application and Data.

This architecture was selected for its maintainability, scalability, security and flexibility. It also provides a clear separation of responsibilities.

- **Proposed Architecture:** Three-Tier Architecture.
- **Backend Structure:** Modular Monolithic Architecture.
- **Code Organization:** MVC principles.

## 6.2 Architectural Layers

### 6.2.1 Presentation Layer

Handles the user interface, including item reporting, searching and submitting claims. It communicates with the backend through API requests.

**Technologies:**
- **React.js:** Supports reusable and interactive components.
- **Tailwind CSS:** Simplifies responsive interface development.

### 6.2.2 Application Layer

Processes requests, manages authentication, validates input and executes business logic. Requests are handled through routes, middleware, controllers, services and models.

**Technologies:**
- **Node.js:** Supports server-side JavaScript.
- **Express.js:** Simplifies REST API development.
- **JWT:** Provides token-based authentication.
- **bcrypt:** Securely hashes user passwords.

### 6.2.3 Data Layer

Stores, retrieves and manages system information while maintaining relationships between database entities.

**Technology:**
- **PostgreSQL:** Supports relational data management, integrity and efficient querying.

## 6.3 Backend Components

- **Authentication:** Manages registration, login and password security.
- **User Management:** Handles profiles, accounts and access roles.
- **Lost and Found Management:** Creates and manages lost and found item reports.
- **Search and Matching:** Searches, filters and identifies possible item matches.
- **Claims and Verification:** Verifies ownership and manages claim approval or rejection.
- **Notifications:** Sends item match alerts and claim updates.
- **Return Management:** Tracks recovered and returned items.
- **Administration:** Manages users and monitors system activities.

## 6.4 Database Design

The database will consist of the following main entities:

- Users
- Items
- Lost Reports
- Found Reports
- Claims
- Notifications
- Return Records

Primary and foreign keys will maintain relationships between entities, while database constraints will ensure data integrity.

## 6.5 Security and Technical Considerations

- Secure password hashing and authentication.
- Role-based access control.
- Input validation and sanitization.
- Secure API and database access.
- Protection of sensitive information.
- Error handling and logging.
- Performance and scalability.
