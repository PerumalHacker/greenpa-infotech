# Greenpa Infotech - Next.js Application

A modern e-commerce and service booking platform for IT products and services, built with Next.js 16, React 19, and TypeScript.

## 🚀 Features

- **Product Catalog**: Browse computers, laptops, printers, and accessories
- **Category Filtering**: Easy navigation through product categories
- **IT Services**: Book professional IT services like repairs, maintenance, networking
- **Service Booking**: Schedule appointments for IT services
- **Responsive Design**: Mobile-friendly interface
- **Mock Data**: Uses JSON files for data (ready for API integration)

## 📁 Project Structure

```
greenpa-nextjs/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── booking/           # Service booking page
│   ├── cart/              # Shopping cart
│   ├── category/[slug]/   # Dynamic category pages
│   ├── faq/               # FAQ page
│   ├── login/             # Login page
│   ├── products/          # Products listing page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout with Navbar/Footer
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Navbar.jsx         # Navigation component
│   └── Footer.jsx         # Footer component
├── data/                  # Mock data (JSON files)
│   ├── categories.json    # Product categories
│   ├── products.json      # Products data
│   └── services.json      # IT services data
└── public/               # Static assets

```

## 🛠️ Technologies

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Framer Motion** - Animations
- **React Icons** - Icon library

## 📦 Installation

1. Navigate to the project directory:
```bash
cd greenpa-nextjs
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

## 📊 Mock Data

The application uses JSON files for data located in the `/data` directory:

- **categories.json**: Product categories with icons and colors
- **products.json**: All products with pricing, ratings, and images
- **services.json**: IT services offerings

You can easily replace these with API calls when ready.

## 🎨 Customization

### Colors
Main colors are defined in `globals.css`:
- Primary: #10b981 (Green)
- Secondary: #3b82f6 (Blue)
- Dark: #1f2937

### Adding New Pages
Create a new folder in `/app` directory with a `page.tsx` file.

### Adding New Products/Services
Edit the JSON files in the `/data` directory.

## 🚀 Deployment

This is ready to deploy on:
- Vercel (recommended for Next.js)
- Netlify
- Any Node.js hosting platform

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- Mobile: < 768px
- Desktop: >= 769px

## 🔜 Future Enhancements

- User authentication
- Shopping cart functionality
- Payment integration
- Backend API integration
- Admin dashboard
- Order management

## 📄 License

This project is for Greenpa Infotech.

## 📞 Contact

For support or inquiries:
- Phone: +91 98765 43210
- Email: info@greenpa.com
- Address: No. 123, Anna Salai, T. Nagar, Chennai - 600017
