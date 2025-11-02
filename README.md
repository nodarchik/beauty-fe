# Beauty Salon Landing Page

A modern, multi-tenant beauty salon landing page with appointment booking functionality. Built with Next.js 16, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🌍 **Multi-language Support**: Georgian, Russian, and English
- 🏢 **Multi-tenant Architecture**: Support for multiple salon tenants
- 📱 **Responsive Design**: Mobile-first approach with beautiful animations
- 📅 **Booking System**: Multi-step appointment booking flow
- 🎨 **Modern UI**: Tailwind CSS with custom animations using Framer Motion
- 🔄 **REST API Ready**: Mocked data layer ready to connect with Golang Gin backend

## Tech Stack

### Frontend
- **Next.js 16** with App Router
- **React 19**
- **TypeScript 5.7+**
- **Tailwind CSS 4**
- **Framer Motion 12+**
- **next-intl 3.x** for internationalization
- **Axios** for API calls

### Backend (To be implemented)
- **Golang** with Gin framework
- RESTful API architecture
- Multi-tenant support

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn
- Docker (optional, for containerized deployment)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd silamazis
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

The app will redirect to the default locale (English). You can access other locales:
- English: http://localhost:3000/en
- Russian: http://localhost:3000/ru
- Georgian: http://localhost:3000/ka

## Docker Deployment

### Build and run with Docker:

```bash
# Build the Docker image
docker build -t beauty-salon-frontend .

# Run the container
docker run -p 3000:3000 beauty-salon-frontend
```

### Using Docker Compose:

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f
```

## Project Structure

```
/app
  /[locale]              # Locale-based routing
    /layout.tsx          # Root layout with i18n
    /page.tsx            # Home page
    /booking
      /page.tsx          # Booking page
/components
  /sections              # Page sections (Hero, Services, Staff, etc.)
  /ui                    # Reusable UI components
  /animations            # Framer Motion wrappers
/contexts
  /TenantContext.tsx     # Multi-tenant state management
  /BookingContext.tsx    # Booking flow state
/lib
  /api                   # API client with mocked data
  /types                 # TypeScript interfaces
/messages                # i18n translations
  /en.json
  /ru.json
  /ka.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Multi-tenant Configuration

The application supports multiple tenants through the `TenantContext`. Each tenant can have:

- Custom branding (colors, logo)
- Business information
- Services and staff
- Business hours
- Social media links

Tenant ID can be passed via:
- Environment variable: `NEXT_PUBLIC_DEFAULT_TENANT_ID`
- API headers: `X-Tenant-ID`
- Query parameters (when backend is implemented)

## API Integration

The frontend is ready to integrate with a Golang Gin backend. The API client is located in `/lib/api/client.ts`.

### Switching from Mock to Real API:

1. Implement the Golang Gin backend with the following endpoints:
   - `GET /api/tenants/:id`
   - `GET /api/services`
   - `GET /api/staff`
   - `GET /api/availability`
   - `POST /api/bookings`
   - `GET /api/gallery`
   - `GET /api/testimonials`
   - `POST /api/contact`

2. Update the API URL in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://your-backend-url/api
```

3. In `/lib/api/client.ts`, set `useMockData = false`

## Internationalization

Add or modify translations in the `/messages` directory:
- `en.json` - English translations
- `ru.json` - Russian translations
- `ka.json` - Georgian translations

## Customization

### Changing Theme Colors

Edit the tenant theme in `/lib/api/mock-data.ts`:

```typescript
theme: {
  primary: '#E91E63',    // Pink
  secondary: '#9C27B0',  // Purple
  accent: '#FF4081',     // Pink accent
  background: '#FFFFFF',
  text: '#333333',
}
```

### Adding New Services

Add services to the `mockServices` array in `/lib/api/mock-data.ts`.

### Adding New Staff Members

Add staff members to the `mockStaff` array in `/lib/api/mock-data.ts`.

## Design Principles

This project follows SOLID principles:

- **Single Responsibility**: Each component has one clear purpose
- **Open/Closed**: Components are extensible via props
- **Liskov Substitution**: Consistent component interfaces
- **Interface Segregation**: Minimal prop requirements
- **Dependency Inversion**: Depends on abstractions (contexts, types)

## Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- Lazy loading for images and components
- Memoization of expensive computations
- Efficient state management with Context API

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@beautysalon.com or open an issue in the repository.
