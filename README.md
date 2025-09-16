# Flex Living Reviews Dashboard

A comprehensive reviews management dashboard for Flex Living properties, built with React, TypeScript, and Tailwind CSS.

## Features

### 🎯 Core Functionality
- **Hostaway Integration**: Normalized review data from Hostaway API (mocked for development)
- **Manager Dashboard**: Intuitive interface for review management and analytics
- **Review Approval Workflow**: Approve, reject, and control website visibility
- **Property Performance**: Detailed analytics and performance metrics
- **Advanced Filtering**: Filter by rating, category, channel, date, and property
- **Google Reviews Exploration**: Research and findings for Google Reviews integration

### 🎨 Design & UX
- **Modern UI**: Clean, professional design with Apple-level aesthetics
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Interactive Analytics**: Visual charts and performance insights
- **Real-time Updates**: Live data synchronization and status updates
- **Micro-interactions**: Smooth animations and hover states

### 🏗️ Architecture
- **Component-based**: Modular React components with clear separation of concerns
- **Type Safety**: Full TypeScript implementation with proper type definitions
- **Custom Hooks**: Reusable logic for data fetching and state management
- **API Layer**: Structured API endpoints with proper error handling

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Icons**: Lucide React
- **Development**: Vite, ESLint
- **Backend**: Express.js (API server)
- **Data**: JSON-based mock data (easily replaceable with real APIs)

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start both the API server and frontend development server
npm run dev:full

# Or start them separately:
npm run server    # API server on http://localhost:3001
npm run dev      # Frontend on http://localhost:5173
```

### Build

```bash
npm run build
```

## API Endpoints

The application includes a complete API server with the following endpoints:

- `GET /api/reviews/hostaway` - Fetch and normalize reviews
- `PATCH /api/reviews/:id/approval` - Update review approval status  
- `GET /api/analytics/properties` - Get property performance data
- `GET /api/reviews/google` - Google Reviews integration exploration
- `GET /api/health` - Health check endpoint

## Key Design Decisions

### 1. Data Normalization
Reviews are normalized on the backend to ensure consistent data structure across different channels (Airbnb, Booking.com, Direct bookings).

### 2. Approval Workflow
Three-state approval system:
- **Pending**: Newly received reviews requiring manager attention
- **Approved**: Reviews approved for internal use
- **Live on Website**: Reviews approved and visible on public website

### 3. Filtering & Search
Comprehensive filtering system with:
- Star rating ranges (mapped to numerical scores)
- Review categories (cleanliness, communication, etc.)
- Booking channels (Airbnb, Booking.com, Direct)
- Property selection
- Date range filtering
- Full-text search across review content

### 4. Property Pages
Recreated Flex Living property detail pages with:
- Professional property photography placeholders
- Detailed property information and amenities
- Guest reviews section (showing only approved reviews)
- Booking interface consistent with rental platforms

### 5. Analytics Dashboard
Real-time analytics including:
- Key performance indicators (KPIs)
- Rating distribution visualization
- Channel performance comparison
- Review approval status tracking
- Property-level performance metrics

## Google Reviews Integration Findings

### Feasibility: ✅ **Possible**

**Technical Approach:**
- Use Google Places API to fetch reviews
- Requires Google Cloud Platform account and Places API access
- Rate limits apply: 100,000 requests per day (can be increased)
- Returns maximum 5 most recent reviews per location

**Implementation Requirements:**
1. **Google Cloud Setup**: Valid GCP account with billing enabled
2. **API Access**: Places API enabled with sufficient quota
3. **Place ID Mapping**: Convert property addresses to Google Place IDs
4. **Data Normalization**: Transform Google review format to match internal structure
5. **Caching Layer**: Implement caching to respect rate limits

**Limitations:**
- Read-only access (cannot modify or respond to reviews)
- Limited to 5 most recent reviews per property
- Rate limiting requires careful quota management
- No real-time notifications for new reviews

**Next Steps:**
1. Set up Google Cloud Platform account
2. Enable Places API and obtain API credentials
3. Map Flex Living property addresses to Place IDs
4. Implement rate limiting and caching strategy
5. Create data transformation layer

## Project Structure

```
src/
├── components/
│   ├── Dashboard/        # Dashboard components
│   ├── Layout/          # Layout components  
│   └── Properties/      # Property-related components
├── hooks/               # Custom React hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── data/               # Mock data and constants
```

## Future Enhancements

- **Real-time Notifications**: WebSocket integration for live review updates
- **Review Response System**: Allow managers to respond to reviews
- **Automated Insights**: AI-powered review analysis and trend detection
- **Multi-language Support**: Handle reviews in different languages
- **Export Functionality**: Export analytics and review data
- **Mobile App**: Native mobile application for managers

## Contributing

This project follows modern React development best practices with:
- Strict TypeScript configuration
- ESLint for code quality
- Component-based architecture
- Proper error handling and loading states
- Accessible UI components

---

Built with ❤️ for Flex Living property management.