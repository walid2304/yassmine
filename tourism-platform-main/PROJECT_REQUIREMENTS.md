# Tourism Platform - Comprehensive Requirements Analysis

## Project Overview
**Project Name:** Plateforme web touristique unifiée (Unified Tourism Web Platform)  
**Institution:** Université Hassan II Casablanca  
**Duration:** 18 weeks (~4.5 months)  
**Team:** KBABRA Yasmine & ELAATIFI Sara  
**Supervisor:** Pr. S. OUNACER

---

## 1. MAIN FEATURES & FUNCTIONALITIES

### Core Value Proposition
- **Unified Platform**: Single interface integrating the entire tourist journey from airport transfer to activities
- **Transparent Pricing**: Deterministic transport pricing based on clear business rules
- **Advanced Search**: Multi-criteria filtering and sorting engine for tourist locations
- **Market-Specific**: Tailored for Moroccan/Maghreb market with local payment options (CMI)
- **Secure & Compliant**: Full compliance with Moroccan law 09-08 and PCI-DSS standards

### Key Differentiators from Competitors
1. Complete coverage of transport + accommodation + activities in one unified interface
2. Transparent, deterministic airport transport pricing
3. Powerful multi-criteria search for tourist locations
4. Strong focus on Moroccan market with French/English support
5. Local payment methods integration (CMI)
6. Data-secure design (law 09-08 compliant)

---

## 2. FUNCTIONAL MODULES

### 2.1. User Management Module
**Technologies:** Node.js, Express.js, JWT, bcrypt, MySQL

#### Functionalities:
- User registration via form
- Secure login with JWT session management
- Email verification
- Optional Two-Factor Authentication (2FA via SMS)
- Password recovery via secure email link
- User profile management (personal info, travel preferences, history)
- Role-based access control:
  - Traveler
  - Service Provider
  - Administrator

---

### 2.2. Transport Service Module
**Technologies:** Node.js, Express.js, Google Maps API

#### Key Functionalities:

**Booking Capabilities:**
- Airport pickup/drop-off reservation
- Transport type selection:
  - Classic taxi
  - VTC (Vehicle with Driver)
  - Car rental (with/without driver)
- Real-time vehicle availability display
- Estimated arrival time

**Dynamic Pricing Calculation:**
The system calculates transparent pricing based on:
- **Base Rate** (fixed per vehicle type)
- **Duration Factor** (estimated travel time from traffic API with hourly coefficient)
- **Night Surcharge** (+25% between 22:00 and 06:00)
- **Weekend Surcharge** (+10% on Saturday and Sunday)
- **Seasonal Surcharge** (+15% in July/August and vacation periods)
- **Luggage Supplement** (flat fee beyond certain number of suitcases)

**External Integration:**
- Google Maps Platform (geolocation, route calculation)
- Multiple payment gateways

**Additional Features:**
- Secure online payment
- Automatic PDF invoice generation and email dispatch
- Transport tracking
- Real-time driver information

---

### 2.3. Catalog & Advanced Search Module
**Technologies:** Node.js, Express.js, MySQL

#### Database Content:
- Comprehensive catalog of locations: restaurants, parks, monuments, activities
- Detailed location cards with:
  - Description
  - Photos/images
  - Operating hours
  - Average price
  - User reviews and ratings
  - Geolocation

#### Search Features:
- **Multi-Criteria Filtering** (all combinable):
  - Category
  - Sub-category
  - Price range
  - Minimum rating
  - Distance from reference point
  - Operating hours
  - Availability
  - Accessibility

- **Sorting Options**:
  - Weighted average rating (weighted by number of reviews)
  - Price (ascending/descending)
  - Distance
  - Popularity

- **Favorites System**: Users can save interesting locations for later

---

### 2.4. Review & Rating System
**Technologies:** MySQL, Node.js

#### Features:
- Text-based reviews with star rating (1-5 stars)
- Weighted average rating calculation
- Display of average rating influenced by review count
- User-generated content management

---

### 2.5. Secure Payment Service Module
**Technologies:** Stripe, PayPal, CMI (Centre Monétique Interbancaire)

#### Payment Features:
- **Multiple Payment Gateways**:
  - Stripe (international)
  - PayPal (international)
  - CMI (Moroccan local payments)
- PCI-DSS compliant encryption
- NO sensitive banking data stored in plain text on server
- **Refund Management**:
  - Automatic refund processing via payment gateway
  - User notification with estimated banking delay
- **Financial Tracking**:
  - Payment history viewable by user
  - Automatic PDF invoice and receipt generation
- Webhook integration for payment status updates

---

### 2.6. Notification System
**Technologies:** Node.js, RabbitMQ/BullMQ, SMTP/SendGrid, Twilio

#### Email Notifications:
- Reservation confirmation
- Pre-travel reminders
- Invoice delivery
- Refund notifications

#### SMS Notifications (via Twilio):
- Transport confirmation
- Driver number and position updates
- Booking status changes

#### Features:
- User-configurable notification preferences
- Choice of notification channels (email, SMS, or both)
- Asynchronous notification queue system

---

### 2.7. Multilingual Management System
**Technologies:** React i18n, Node.js i18n

#### Supported Languages:
- French
- English

#### Implementation:
- Frontend translations (React-based)
- Backend API translations (Node.js-based)
- Tourist location content in multiple languages

---

### 2.8. Error Handling & Customer Support Module
**Technologies:** MySQL, Node.js, SMTP

#### Features:

**Cancellation Management:**
- Clear cancellation rules based on advance notice:
  - Free cancellation
  - Partial cancellation fees
  - Full cancellation fees
- Automatic refund triggers and processing
- Refund notification with banking delay estimate

**Dispute Management:**
- Support ticket creation and tracking
- Ticket workflow management
- Support team assignment and resolution

**Knowledge Base (FAQ):**
- Searchable FAQ database
- Free access without authentication
- Keyword-based search

---

### 2.9. Backend API Services Architecture

**Authentication & Security Service:**
- User registration
- Secure login
- JWT token generation and validation
- Password hashing (bcrypt with cost 12)
- Password reset functionality
- 2FA implementation

**User Service:**
- Profile management
- Preference storage
- Booking history
- Personal information management
- Payment method references

**Booking Service (Vehicle Rentals):**
- Rental vehicle reservations
- Availability verification
- Reservation status management (confirmed, cancelled, pending)
- User-reservation associations
- Date range management
- Cost calculation for rentals

**Catalog Service:**
- Tourist location management
- Result sorting algorithms
- Data enrichment (images, descriptions)
- REST API exposure to frontend

**Notification Service (Async):**
- Email dispatch (SMTP/SendGrid)
- SMS dispatch (Twilio)
- Queue-based async processing
- Delivery confirmation tracking

---

## 3. DATABASE STRUCTURE & DATA MODELS

### Core Entities (MySQL 8)

**User**
- User identification
- Account credentials
- User type/role
- Contact information

**Profile**
- Travel preferences
- Interests
- Travel history
- User preferences

**Place** (Tourist Locations)
- Location details
- Category/Sub-category
- Geolocation
- Hours of operation
- Media (photos)
- Pricing information

**TransportBooking**
- Specialization for airport/ground transport
- Pickup/drop-off points
- Vehicle type
- Booking details

**TransportQuote/Pricing**
- Distance
- Duration
- Base rates
- Surcharges (night, weekend, seasonal)
- Luggage fees
- Total estimated cost

**VehicleBooking** (Car Rental)
- Vehicle selection
- Rental dates
- Rental cost calculation
- Vehicle specifications

**Payment**
- Transaction records
- Payment method used
- Amount
- Status (pending, completed, failed, refunded)
- Timestamp
- Payment gateway reference

**Invoice**
- Generated from reservations
- PDF format storage
- Invoice number
- Itemization
- Tax calculation
- Payment confirmation

**Review**
- Associated place or service
- Author user
- Rating (1-5 stars)
- Text content
- Timestamp
- Helpfulness metrics

**Notification**
- Notification history
- Type (email, SMS)
- Status (sent, failed, bounced)
- Recipient
- Content
- Timestamp

**SupportTicket**
- Issue description
- Status (open, in-progress, resolved, closed)
- Priority
- Assigned support agent
- Created date
- Resolution date
- Resolution notes

**Approximately 20+ core tables** with relationships maintained for data integrity

---

## 4. USER ROLES & PERMISSIONS

### Role: Traveler/Regular User
**Capabilities:**
- Register and maintain profile
- Search tourist locations with advanced filters
- Create/view/modify reservations
- Make bookings and payments
- Rate locations and write reviews
- View booking history and invoices
- Manage notification preferences
- Access FAQ and submit support tickets
- Cancel reservations (subject to policy)
- Request refunds

### Role: Service Provider
**Capabilities:**
- Register as provider
- Manage business information
- View bookings related to their services
- Respond to reviews
- Submit location information
- Access analytics dashboard (future scope)

### Role: Administrator
**Capabilities:**
- Complete platform administration
- User and content management
- Approve/reject user-generated content
- Handle escalated support tickets
- Access analytics and reporting
- System configuration
- Payment reconciliation
- Security audit access

---

## 5. API ENDPOINTS & BACKEND REQUIREMENTS

### Authentication Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User login (returns JWT token)
- `POST /auth/refresh-token` - Token refresh
- `POST /auth/logout` - Logout
- `POST /auth/forgot-password` - Initiate password reset
- `POST /auth/reset-password` - Complete password reset
- `POST /auth/verify-email` - Email verification

### User Endpoints
- `GET /users/:id` - Get user profile
- `PUT /users/:id` - Update user profile
- `GET /users/:id/bookings` - Get user booking history
- `GET /users/:id/invoices` - Get user invoices
- `PUT /users/:id/preferences` - Update preferences
- `DELETE /users/:id` - Delete account (GDPR compliance)

### Transport Endpoints
- `GET /transport/estimate` - Get price estimate (query: origin, destination, date, time)
- `POST /transport/booking` - Create transport booking
- `GET /transport/booking/:id` - Get booking details
- `PUT /transport/booking/:id/cancel` - Cancel booking
- `GET /transport/booking/:id/status` - Get real-time booking status
- `GET /transport/drivers/:id/location` - Get driver location (real-time)

### Catalog & Search Endpoints
- `GET /places` - List places with filters
  - Query params: category, subcategory, price_min, price_max, rating_min, distance, lat, lng, hours, accessibility
  - Sort params: rating, price, distance, popularity
- `GET /places/:id` - Get place details
- `GET /places/:id/reviews` - Get place reviews
- `POST /places/:id/reviews` - Post review (authenticated)
- `GET /places/search` - Advanced search with multiple criteria

### Booking Endpoints (General)
- `POST /bookings` - Create booking
- `GET /bookings/:id` - Get booking details
- `PUT /bookings/:id/cancel` - Cancel booking
- `GET /bookings/:id/invoice` - Get booking invoice

### Payment Endpoints
- `POST /payments/process` - Process payment
- `GET /payments/:id` - Get payment details
- `POST /payments/:id/refund` - Initiate refund
- `GET /payments/:id/invoice` - Get payment invoice
- `POST /payments/webhook` - Payment gateway webhook endpoint

### Notification Endpoints
- `GET /notifications` - Get user notifications
- `PUT /notifications/:id/read` - Mark notification as read
- `PUT /notifications/preferences` - Update notification preferences
- `POST /notifications/unsubscribe` - Unsubscribe from notifications

### Support Endpoints
- `POST /support/tickets` - Create support ticket
- `GET /support/tickets/:id` - Get ticket details
- `PUT /support/tickets/:id` - Update ticket
- `GET /support/faq` - Get FAQ entries
- `GET /support/faq/search` - Search FAQ

### Administrative Endpoints
- `GET /admin/dashboard` - Dashboard statistics
- `GET /admin/users` - Manage users
- `GET /admin/bookings` - Manage bookings
- `PUT /admin/places/:id/approve` - Approve content
- `DELETE /admin/places/:id` - Remove content
- `GET /admin/payments` - Payment reconciliation
- `GET /admin/security/audit` - Security audit logs

---

## 6. FRONTEND PAGES & COMPONENTS

### Main Pages Required:

**1. Landing/Homepage**
- Platform overview
- Quick search widget
- Featured destinations
- User testimonials
- Call-to-action buttons

**2. Registration/Login Page**
- Registration form
- Login form
- Password recovery
- Social login (optional future)
- Email verification flow

**3. User Dashboard/Profile**
- User profile information
- Profile editing
- Booking history
- Invoice management
- Notification preferences
- Settings

**4. Search & Discovery Page**
- Advanced search interface with:
  - Multi-criteria filters
  - Sorting options
  - Real-time result updates
  - Map view integration
  - Results listing

**5. Place Details Page**
- Complete location information
- Photo gallery
- Hours and accessibility info
- Reviews and ratings section
- Review submission form
- Related locations
- Favorites toggle

**6. Transport Booking Flow**
- Pickup/drop-off point selection
- Date/time selection
- Transport type selection
- Real-time price calculation
- Payment method selection
- Booking confirmation

**7. Payment Page**
- Multiple payment gateway options
- Secure payment processing
- Transaction confirmation
- Invoice generation

**8. Booking Management Page**
- Active bookings list
- Booking details view
- Cancellation interface
- Booking status tracking
- Document downloads (invoices)

**9. Itinerary/Trip Planning Page**
- Multi-day trip builder
- Day-by-day activities
- Transport coordination
- Print/export functionality

**10. Admin Dashboard**
- User management
- Content management
- Payment reconciliation
- Analytics and reporting
- Support ticket management

**11. Support/FAQ Page**
- FAQ search interface
- FAQ article display
- Support ticket creation
- Ticket tracking
- Chat support interface (future)

**12. Error Pages**
- 404 Not Found
- 500 Server Error
- Custom error pages with helpful information

---

## 7. TECHNICAL REQUIREMENTS

### Frontend Stack
- **Framework:** React.js 18 with Next.js 14
- **Styling:** CSS/PostCSS
- **Internationalization:** i18n for French/English
- **State Management:** (TBD - likely Redux or Context API)
- **API Communication:** Axios or Fetch API
- **Forms:** React Hook Form or Formik
- **Date Handling:** Date-fns or Moment.js
- **Maps:** Google Maps integration
- **UI Library:** (To be determined)

### Backend Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL 8
- **ORM:** (To be determined - likely Sequelize or TypeORM)
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcrypt (cost 12)
- **Validation:** (To be determined)
- **Async Processing:** RabbitMQ or BullMQ for queues
- **API Documentation:** OpenAPI/Swagger

### External APIs to Integrate
- **Google Maps Platform** (geolocation, directions, geocoding, places)
- **Stripe** (international payments)
- **PayPal** (international payments)
- **CMI** (Moroccan payment processing)
- **SendGrid** (Email delivery)
- **Twilio** (SMS delivery)

### Infrastructure & DevOps
- **Containerization:** Docker & Docker Compose
- **CI/CD:** GitHub Actions or GitLab CI
- **Monitoring:** Prometheus, Grafana
- **Logging:** Loki (centralized logs)
- **Deployment:** VPS Linux (Cloud provider TBD)
- **SSL/TLS:** Version 1.3
- **CDN:** (TBD for static assets)

### Security Requirements
- **Data Protection:** Moroccan law 09-08 compliance
- **Payment Security:** PCI-DSS compliance
- **Password Encryption:** bcrypt (cost 12)
- **Communication:** TLS 1.3 end-to-end
- **Attack Prevention:**
  - SQL injection protection
  - XSS (Cross-Site Scripting) prevention
  - CSRF (Cross-Site Request Forgery) protection
  - Rate limiting for brute force protection
- **Pre-Production:** Security audit (OWASP Top 10)
- **Data Backup:** Daily automated backups with 30-day retention
- **Disaster Recovery:** Documented recovery plan

---

## 8. NON-FUNCTIONAL REQUIREMENTS

### Performance
- **Response Time:** Average < 2 seconds for main pages
- **Search Performance:** Filtered search < 500ms for 10,000 locations
- **Concurrent Users:**
  - Initial capacity: 500 simultaneous users
  - Scalable to: 5,000 simultaneous users (horizontal scaling)
- **Database Optimization:** Indexed queries, connection pooling
- **CDN:** Static assets delivery optimization

### Reliability & Availability
- **Uptime Target:** > 99% availability
- **Database Backups:** Daily automated backups
- **Backup Retention:** 30 days minimum
- **Disaster Recovery:** Documented RTO/RPO plans
- **Error Rate:** < 1% for transactions

### Scalability
- **Horizontal Scaling:** Docker containerization for easy scaling
- **Load Balancing:** (TBD - likely Nginx or cloud provider LB)
- **Caching Strategy:** (TBD - Redis or similar)

### Usability & Accessibility
- **Responsive Design:** Mobile-first approach
  - Desktop (1920px+)
  - Tablet (768px - 1024px)
  - Mobile (320px - 768px)
- **Browser Support:** Latest versions of:
  - Chrome
  - Firefox
  - Safari
  - Edge
- **Accessibility:** WCAG 2.1 level AA compliance (recommended)
- **Validation:** User testing with > 70% satisfaction rate

### Maintainability
- **Code Quality:** Clean, documented code
- **Testing Coverage:** > 70% on critical services
- **Code Reviews:** Mandatory before merge (Pull Requests)
- **Documentation:**
  - Technical documentation (architecture, ERD, API specs)
  - User guides
  - Deployment procedures
  - Troubleshooting guides

---

## 9. ACCEPTANCE CRITERIA

The platform will be considered compliant if it meets:

✅ Responsive interface for desktop, tablet, and mobile (mobile-first)  
✅ Average response time < 2 seconds for main pages  
✅ Relevant search results validated by user testing (> 70% satisfaction)  
✅ Reliable reservations with < 1% error rate  
✅ PCI-DSS compliant payment processing  
✅ > 99% uptime during observation period  
✅ All functional modules implemented and operational  
✅ Security audit passed (OWASP Top 10)  
✅ Complete documentation delivered  
✅ Successful deployment on VPS  

---

## 10. PROJECT TIMELINE & PHASES

### Phase 1: Analysis & Requirements (Weeks 1-3)
- Context and competitor analysis
- Requirements documentation
- Stakeholder validation

### Phase 2: Design & Architecture (Weeks 3-6)
- UML diagrams (use cases, classes, sequences, activities)
- Entity-Relationship Diagram (ERD)
- OpenAPI specifications
- UI/UX design

### Phase 3: UI/UX Prototyping (Weeks 5-7)
- Low-fidelity wireframes (Figma)
- High-fidelity mockups
- Interactive prototypes
- User journey validation

### Phase 4: Backend Development (Weeks 6-13)
- Modular development priority:
  1. Authentication
  2. User Management
  3. Catalog
  4. Booking
  5. Transport
  6. Payment
  7. Notification
  8. Administration
- Pricing formula implementation
- Unit & integration testing

### Phase 5: Frontend Development (Weeks 8-15)
- Next.js project initialization
- Component library setup
- Main page development
- Backend API integration
- Multilingual implementation

### Phase 6: External API Integration (Weeks 12-15)
- Google Maps Platform
- Payment gateways (Stripe, PayPal, CMI)
- Email service (SendGrid)
- SMS service (Twilio)

### Phase 7: Testing & Security (Weeks 14-17)
- Manual functional testing
- Security audit (OWASP Top 10)
- Performance optimization
- Bug fixes

### Phase 8: Deployment & Documentation (Weeks 16-18)
- VPS deployment with Docker Compose
- Domain and SSL certificate setup
- Technical documentation
- User guides
- Final presentation and defense

---

## 11. CONSTRAINTS & CONSIDERATIONS

### Budget Constraints
- Academic project - zero budget
- Open-source and free tools only
- Production costs minimized with free tiers (Google Maps, Stripe test mode, student hosting)

### Timeline Constraints
- 18 weeks total (~4.5 months)
- Academic calendar constraints
- Bi-weekly supervisor meetings

### Technical Constraints
- MySQL 8 for data persistence (relational DB only)
- Node.js/Express for backend
- React/Next.js for frontend
- No microservices (monolithic architecture)

### Regulatory Constraints
- Moroccan Law 09-08 (data protection)
- PCI-DSS (payment processing)
- Moroccan consumer rights law 31-08
- CNDP compliance

### Organizational Constraints
- 2-person team (KBABRA & ELAATIFI)
- Single supervisor
- Git/GitHub for version control
- GitHub Projects for task management

---

## 12. RISK MANAGEMENT

| Risk | Severity | Mitigation |
|------|----------|-----------|
| External API unavailability | Medium | Implement fallback APIs (Stripe backup to CMI), graceful error handling, degraded mode |
| Transport pricing inaccuracies | Medium | Define clear calculation rules, comprehensive test suite validation |
| Payment security breach | **Critical** | Delegate all card processing to Stripe/CMI, never store sensitive data, security audit before launch |
| Scope creep | Medium | Strict requirements document adherence, change control process |
| Performance issues at scale | Medium | Implement caching, query optimization, load testing before launch |
| Database corruption | Medium | Daily automated backups, tested recovery procedures |

---

## 13. DELIVERABLES

1. **This Requirements Document** (Cahier des Charges)
2. **Design Document** (UML diagrams, ERD, API specs in OpenAPI)
3. **Prototype** (Figma designs and interactive prototype)
4. **Complete Source Code** (Backend + Frontend in Git)
5. **Technical Documentation** (Architecture, deployment, API reference)
6. **User Guide** (How to use the platform)
7. **Defense Presentation**
8. **Deployed Live Platform** (On VPS with domain)

---

## 14. SUCCESS METRICS

- ✅ All 8 modules implemented and functioning
- ✅ > 70% user satisfaction on usability testing
- ✅ < 2 seconds average response time
- ✅ < 1% transaction error rate
- ✅ > 99% platform availability
- ✅ Zero critical security vulnerabilities
- ✅ All requirements in this document addressed
- ✅ Complete documentation delivered
- ✅ Successful live deployment

---

**Document Version:** 1.0  
**Last Updated:** May 2026  
**Project Status:** In Requirements Analysis Phase
