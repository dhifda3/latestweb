# ASFAR TRAVEL Website

Modern, fully responsive website for ASFAR TRAVEL - IATA-accredited travel agency in Cameroon specializing in Hajj & Umrah pilgrimages and tourist packages.

## 🚀 Tech Stack

- **Frontend**: React.js with Tailwind CSS
- **Backend**: Node.js with Express
- **Database**: MySQL
- **Styling**: Tailwind CSS for responsive design

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd "travel agency project"
```

### 2. Install dependencies

Install backend dependencies:
```bash
npm install
```

Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

Or use the combined command:
```bash
npm run install-all
```

### 3. Database Setup

1. Create MySQL database:
```bash
mysql -u root -p < server/config/database.sql
```

Or manually:
- Open MySQL and create database: `CREATE DATABASE asfar_travel;`
- Import the schema: `mysql -u root -p asfar_travel < server/config/database.sql`

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` file with your database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=asfar_travel
PORT=5000
NODE_ENV=development
```

## 🎯 Running the Application

### Development Mode

Run both frontend and backend simultaneously:
```bash
npm run dev
```

Or run separately:

**Backend** (Terminal 1):
```bash
npm run server
```

**Frontend** (Terminal 2):
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production Build

Build the React app:
```bash
npm run build
```

The build folder will contain the optimized production build.

## 📁 Project Structure

```
travel agency project/
├── client/                 # React frontend application
│   ├── public/            # Public assets
│   └── src/
│       ├── components/    # React components
│       │   ├── Layout/    # Header, Footer
│       └── pages/         # Page components
│       ├── App.js         # Main app component
│       └── index.js       # Entry point
├── server/                # Node.js backend
│   ├── config/           # Database configuration
│   ├── routes/           # API routes
│   └── index.js          # Server entry point
├── package.json          # Root package.json
└── README.md            # This file
```

## 🌐 Pages

- **Home** (`/`) - Hero section, services overview, current offers, testimonials
- **Hajj & Umrah** (`/hajj-umrah`) - Pilgrimage packages and information
- **Voyages & Packages** (`/voyages-packages`) - Tourist packages and destinations
- **Billetterie & Services** (`/billetterie-services`) - Flight booking, visas, insurance
- **À Propos** (`/a-propos`) - About us, mission, values
- **Contact** (`/contact`) - Contact form and agency locations

## 🎨 Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Modern UI with Tailwind CSS
- ✅ Contact form with backend integration
- ✅ WhatsApp integration
- ✅ Dynamic package and testimonial management
- ✅ SEO-friendly structure
- ✅ Accessibility features (ARIA labels, alt texts)

## 📱 Contact Information

**ASFAR TRAVEL**
- Email: contact@asfartravel.cm
- Phone: +237 694 03 30 69 / +237 699 21 94 32
- Instagram: @asfartravelcm
- Facebook: ASFAR TRAVEL
- Website: asfartravel.cm

**Main Office:**
Hippodrome Face Direction Générale MTN, Yaoundé, Cameroon

## 📝 API Endpoints

- `GET /api/health` - Health check
- `GET /api/packages` - Get all packages (optional: `?category=hajj&featured=true`)
- `GET /api/packages/:id` - Get single package
- `GET /api/testimonials` - Get testimonials (optional: `?featured=true`)
- `POST /api/contact/submit` - Submit contact form
- `GET /api/contact/all` - Get all contact submissions (admin)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=asfar_travel
PORT=5000
NODE_ENV=development
```

## 📄 License

© 2024 ASFAR TRAVEL. All rights reserved.

## 👥 Development

For questions or support, contact the development team or ASFAR TRAVEL directly.

---

**Tagline**: Voyagez sans stress avec ASFAR TRAVEL
