# AI-Powered E-Commerce Platform

A modern, AI-enhanced e-commerce application built with Next.js and MongoDB.

## Overview

This is a full-stack e-commerce platform featuring AI-powered search, product recommendations, and seamless checkout experience. Built with Next.js for the frontend and MongoDB for data persistence.

## Features

- 🤖 **AI-Powered Search** - Intelligent product search using embeddings
- 🛒 **Shopping Cart** - Persistent cart management with context API
- 💳 **Checkout System** - Streamlined payment processing
- 📦 **Product Management** - Dynamic product catalog with MongoDB
- 🔍 **Product Embeddings** - AI-powered product embeddings for better recommendations
- 📱 **Responsive Design** - Mobile-friendly UI with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14, React
- **Backend**: Next.js API Routes
- **Database**: MongoDB
- **Styling**: Tailwind CSS, PostCSS
- **State Management**: React Context API
- **Linting**: ESLint

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── aisearch/      # AI-powered search endpoint
│   │   ├── checkout/      # Checkout processing
│   │   ├── embeding/      # Product embeddings
│   │   ├── Products/      # Product data endpoints
│   │   └── seed/          # Database seeding
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   ├── about/             # About page
│   ├── cart/              # Shopping cart page
│   └── checkout/          # Checkout page
├── components/            # React components
│   └── Navbar.js          # Navigation bar
├── context/               # React context
│   └── CartContext.js     # Cart state management
├── lib/                   # Utility functions
│   └── db.js              # Database connection
├── models/                # MongoDB schemas
│   ├── Product.js         # Product model
│   └── checkout.js        # Checkout model
├── public/                # Static assets
└── config files           # Next.js, PostCSS, ESLint config
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mongo-ecom
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file with:
```env
MONGODB_URI=your_mongodb_connection_string
```

4. Seed the database (optional):
```bash
curl http://localhost:3000/api/seed
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## API Endpoints

### Products
- `GET /api/Products` - Get all products
- `GET /api/Products?id={id}` - Get product by ID

### Search
- `POST /api/aisearch` - AI-powered product search

### Embeddings
- `POST /api/embeding` - Generate product embeddings

### Checkout
- `POST /api/checkout` - Process checkout

### Database
- `GET /api/seed` - Seed database with initial data

## Features Details

### AI Search
The AI search functionality uses product embeddings to provide intelligent search results based on semantic meaning rather than just keyword matching.

### Cart Management
Shopping cart state is managed using React Context API, allowing for global state management without prop drilling.

### Responsive Design
Built with Tailwind CSS for a modern, responsive user interface that works seamlessly across all devices.

## Environment Variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=<your-mongodb-connection-string>
```

## Development

### Code Quality
- ESLint configuration for code consistency
- Next.js best practices
- Modern JavaScript (ES6+)

### Linting
```bash
npm run lint
```

## Deployment

This project can be deployed on Vercel or any Node.js hosting platform.

### Vercel Deployment

1. Push your code to a Git repository
2. Import the project on [Vercel](https://vercel.com)
3. Set environment variables
4. Deploy

## Contributing

1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push to your branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ using Next.js and MongoDB**
