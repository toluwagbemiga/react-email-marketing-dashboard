# Email Marketing Dashboard

A modern React-based dashboard for managing email marketing campaigns, built with TypeScript and Tailwind CSS.

## Features

- **Authentication**: Login and registration with JWT tokens
- **Dashboard**: Overview of campaigns, subscribers, mailing lists, and templates
- **Campaign Management**: Create, edit, and send email campaigns
- **Subscriber Management**: Add, edit, and manage subscribers with filtering and search
- **Mailing Lists**: Organize subscribers into targeted lists
- **Template Management**: Create and manage email templates (public and private)
- **Backend Switching**: Support for both Laravel and NestJS backends
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Running backend (Laravel or NestJS)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Configure environment variables:
```env
REACT_APP_API_URL=http://localhost:8000/api  # Laravel backend
# OR
REACT_APP_API_URL=http://localhost:3001      # NestJS backend
```

4. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`.

## Backend Integration

This dashboard is designed to work with both Laravel and NestJS backends:

### Laravel Backend
- Base URL: `http://localhost:8000/api`
- Authentication: Laravel Sanctum
- Database: SQLite/MySQL

### NestJS Backend
- Base URL: `http://localhost:3001`
- Authentication: JWT with Passport
- Database: In-memory (for demo)

You can switch between backends using the dropdown in the dashboard header.

## API Endpoints

The dashboard expects the following API endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout

### Campaigns
- `GET /campaigns` - List campaigns
- `POST /campaigns` - Create campaign
- `GET /campaigns/:id` - Get campaign
- `PUT /campaigns/:id` - Update campaign
- `DELETE /campaigns/:id` - Delete campaign
- `POST /campaigns/:id/send` - Send campaign

### Subscribers
- `GET /subscribers` - List subscribers (with filtering)
- `POST /subscribers` - Create subscriber
- `GET /subscribers/:id` - Get subscriber
- `PUT /subscribers/:id` - Update subscriber
- `DELETE /subscribers/:id` - Delete subscriber
- `POST /subscribers/:id/unsubscribe` - Unsubscribe

### Mailing Lists
- `GET /mailing-lists` - List mailing lists
- `POST /mailing-lists` - Create mailing list
- `GET /mailing-lists/:id` - Get mailing list
- `PUT /mailing-lists/:id` - Update mailing list
- `DELETE /mailing-lists/:id` - Delete mailing list

### Templates
- `GET /templates` - List templates
- `POST /templates` - Create template
- `GET /templates/:id` - Get template
- `PUT /templates/:id` - Update template
- `DELETE /templates/:id` - Delete template
- `POST /templates/:id/duplicate` - Duplicate template

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.tsx      # Main layout with navigation
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Login.tsx       # Login page
│   ├── Register.tsx    # Registration page
│   ├── Campaigns.tsx   # Campaign management
│   ├── Subscribers.tsx # Subscriber management
│   ├── MailingLists.tsx # Mailing list management
│   └── Templates.tsx   # Template management
├── services/           # API services
│   └── api.ts         # API client with axios
├── types/              # TypeScript type definitions
│   └── index.ts       # Shared types
├── App.tsx            # Main app component with routing
└── index.tsx          # App entry point
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Features in Detail

### Authentication
- JWT-based authentication with automatic token refresh
- Protected routes that redirect to login
- User context for managing auth state

### Dashboard
- Real-time statistics and metrics
- Quick action buttons for common tasks
- Recent activity feed
- Backend switching capability

### Campaign Management
- Create and edit email campaigns
- Send campaigns to mailing lists
- Track open rates and click rates
- Campaign status management (draft, sent, scheduled)

### Subscriber Management
- Add subscribers individually or via import
- Search and filter subscribers
- Tag management
- Unsubscribe handling
- Custom fields support

### Mailing Lists
- Create targeted subscriber lists
- View subscriber counts
- List management and organization

### Templates
- Create reusable email templates
- Public and private template sharing
- Template duplication
- Rich content support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.