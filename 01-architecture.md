# 6. System Architecture and Technical Design

## 6.1 Architectural Approach

TraceIT will use a Three-Tier Architecture to split its major operations into three layers: Presentation, Application and Data.

This architecture was selected for its maintainability, organization, security and flexibility. It also provides a clear separation of responsibilities.

- **Proposed Architecture:** Three-Tier Architecture.
- **Backend Structure:** Modular Monolithic Architecture.
- **Code Organization:** MVC principles.

## 6.2 Architectural Layers

### 6.2.1 Presentation Layer

Handles the user interface, item reporting, searching and submitting claims. It communicates with the backend through API requests.

The tools used will be React.js to build the user interface and Tailwind CSS in the place of regular CSS quicker interface customization.

### 6.2.2 Application Layer

This layer will handle request processing, authentication management, input validation and business logic execution.

The tools that will be used include:

- **Node.js:** To provide an environment for the backend to run
- **Express.js:** To simplify API development and to handle requests
- **JWT (JSON Web Token):** For authentication and authorization
- **bcrypt:** To hide user passwords with hashes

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
