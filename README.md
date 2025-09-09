# HotelHub - Hotel Reservation Website

A modern, responsive hotel reservation website built with Next.js, Supabase, and Tailwind CSS. Features real-time booking, user authentication, and a beautiful mobile-friendly interface.

![HotelHub Screenshot](https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=400&fit=crop)

## 🚀 Features

- **🏨 Hotel Management**: Browse and search hotels with detailed information
- **📅 Real-time Booking**: Check availability and make reservations instantly
- **🔐 Authentication**: Secure user registration and login with Supabase Auth
- **📱 Responsive Design**: Optimized for all devices with Tailwind CSS
- **⭐ Reviews & Ratings**: User reviews and hotel rating system
- **❤️ Favorites**: Save favorite hotels for quick access
- **🔍 Advanced Search**: Filter by price, location, amenities, and ratings
- **💳 Booking Management**: View and manage reservations
- **🌐 Real-time Updates**: Live data synchronization with Supabase
- **🎨 Modern UI**: Clean, professional design with smooth animations

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Headless UI
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast
- **Deployment**: Vercel
- **Development**: ESLint, TypeScript

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18.0 or later
- npm or yarn package manager
- A Supabase account
- A Vercel account (for deployment)

## ⚡ Quick Start

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd hotel
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Copy the SQL schema from `supabase/schema.sql` and run it in the Supabase SQL editor
4. Enable Row Level Security (RLS) policies as defined in the schema

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🗄️ Database Setup

### Supabase Schema

The application uses the following database tables:

- **profiles**: User profile information
- **hotels**: Hotel listings and details
- **bookings**: Reservation data
- **reviews**: Hotel reviews and ratings
- **favorites**: User favorite hotels
- **admin_users**: Admin user management

### Sample Data

The schema includes sample hotel data to get you started. You can modify or add more hotels through the Supabase dashboard or by updating the SQL file.

## 🎨 Customization

### Styling

The application uses Tailwind CSS for styling. You can customize:

- Colors in `tailwind.config.ts`
- Components in `src/components/`
- Global styles in `src/app/globals.css`

### Features

Add or modify features by:

- Creating new pages in `src/app/`
- Adding components in `src/components/`
- Extending types in `src/types/`
- Adding utilities in `src/utils/`

## 📱 Pages Structure

```
src/app/
├── page.tsx                 # Homepage
├── hotels/
│   ├── page.tsx            # Hotel listings
│   └── [id]/page.tsx       # Hotel details
├── auth/
│   ├── login/page.tsx      # Login page
│   └── signup/page.tsx     # Registration page
└── bookings/
    └── [id]/page.tsx       # Booking details
```

## 🔧 Configuration

### Authentication

Configure authentication providers in Supabase:

1. Go to Authentication > Providers in your Supabase dashboard
2. Enable desired providers (Google, GitHub, etc.)
3. Add redirect URLs for your domain

### Email Templates

Customize email templates in Supabase:

1. Go to Authentication > Templates
2. Modify confirmation and password reset emails

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Environment Variables for Production

Add these to your Vercel project settings:

```env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_supabase_anon_key
```

### Domain Configuration

1. Update redirect URLs in Supabase Auth settings
2. Configure your custom domain in Vercel
3. Update CORS settings if needed

## 🔒 Security

- Row Level Security (RLS) enabled on all tables
- Secure authentication with Supabase Auth
- Input validation and sanitization
- Protected API routes
- HTTPS enforcement in production

## 🧪 Testing

Run the development server and test:

1. User registration and login
2. Hotel search and filtering
3. Booking creation and management
4. Responsive design on different devices
5. Real-time updates

## 📊 Performance

The application is optimized for performance:

- Next.js App Router for efficient routing
- Image optimization with Next.js Image component
- Lazy loading of components
- Efficient database queries with indexes
- CDN delivery via Vercel

## 🐛 Troubleshooting

### Common Issues

**Supabase Connection Error**
- Verify your environment variables
- Check if your Supabase project is active
- Ensure RLS policies are properly configured

**Build Errors**
- Run `npm install` to ensure all dependencies are installed
- Check for TypeScript errors with `npm run build`
- Verify all required environment variables are set

**Authentication Issues**
- Check Supabase Auth configuration
- Verify redirect URLs match your domain
- Ensure email templates are configured

## 📚 API Reference

### Supabase Tables

#### Hotels
- `GET /hotels` - List all hotels
- `GET /hotels/:id` - Get hotel details

#### Bookings
- `POST /bookings` - Create new booking
- `GET /bookings` - Get user bookings
- `PATCH /bookings/:id` - Update booking

#### Reviews
- `POST /reviews` - Add hotel review
- `GET /hotels/:id/reviews` - Get hotel reviews

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit: `git commit -m 'Add feature'`
5. Push: `git push origin feature-name`
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the React framework
- [Supabase](https://supabase.com/) for the backend services
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vercel](https://vercel.com/) for deployment
- [Unsplash](https://unsplash.com/) for sample images

## 📞 Support

For support and questions:

- Create an issue on GitHub
- Check the documentation
- Review the troubleshooting section

---

Built with ❤️ using Next.js and Supabase# hotel
