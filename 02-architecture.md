

# TraceIT - LOST AND FOUND MANAGEMENT SYSTEM

## 1. Shape-of-System Decision

For TraceIT, We have decided to use a **Modular Monolithic Architecture** for our Lost and Found Management System.

This means that TraceIT will be developed as one main application but divided into different modules, with each module handling a specific responsibility.

The major modules will include:

- **User Management:** Handles user registration, login and user profiles.
- **Lost Item Reporting:** Allows users to report items they have lost.
- **Found Item Reporting:** Allows users to upload details and pictures of items they have found.
- **Search and Matching:** Allows users to search for lost and found items.
- **Claim Management:** Allows users to submit claims and administrators to verify ownership.
- **Admin Management:** Allows administrators to manage reports, users and claims.

### Reason for Our Decision

For TraceIT, We chose a modular monolithic architecture because it is easier to develop, test, maintain and deploy, especially for a small development team.


## 2. Database Decision and Hosting

We have decided to use **PostgreSQL** as our database management system for TraceIT.

PostgreSQL will store important information such as:

- User registration and login details.
- Lost item descriptions and categories.
- Found item descriptions and pictures' storage references.
- Locations and dates where items were lost or found.
- Claim requests and their statuses.
- Administrator records and activities.

### Database Hosting

We plan to host our PostgreSQL database using **Supabase**, a cloud-based platform that provides managed PostgreSQL database services.

We chose Supabase because it provides reliable database hosting, backups, security features and easy access to the database from our application.

This will allow users to access the system online without requiring the database to be installed on their personal devices.

## 3. What to Buy and What to Build

### What We Plan to Buy or Use as a Service

1. **Domain Name:** To make TraceIT  a recognizable web address.
2. **Cloud Hosting:** To make TraceIT accessible online.
3. **Database Hosting:** To host our PostgreSQL database using Supabase.
4. **Cloud Storage:** To store pictures of lost and found items.
5. **Authentication Services:** To support secure user registration and login.

### What We Plan to Build

1. **User Interface:** A simple and user-friendly interface for accessing TraceIT.
2. **User Registration and Login:** A system that allows users to create accounts and sign in.
3. **Lost Item Reporting:** A feature that allows users to report missing belongings.
4. **Found Item Reporting:** A feature for reporting items that have been recovered.
5. **Search Functionality:** A feature that allows users to search for items using names, categories and descriptions.
6. **Claim Verification:** A feature that allows users to claim their belongings while administrators verify ownership.
7. **Admin Dashboard:** A dashboard for managing users, reports and claims.

### Conclusion

Our decision is to use existing technologies and services for infrastructure while building the main functionalities ourselves for TraceIT. This will help reduce development time and costs while allowing us to create a system that meets the specific needs of our users.
