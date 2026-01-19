# Setup Guide - ASFAR TRAVEL Website

## Quick Start

### Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

Or use the combined command:
```bash
npm run install-all
```

### Step 2: Database Setup

1. **Start MySQL Server**
   - Ensure MySQL is running on your system

2. **Create Database**
   ```bash
   mysql -u root -p
   ```
   Then in MySQL:
   ```sql
   CREATE DATABASE asfar_travel;
   USE asfar_travel;
   SOURCE server/config/database.sql;
   ```

   Or import directly:
   ```bash
   mysql -u root -p < server/config/database.sql
   ```

3. **Configure Environment Variables**
   
   Create a `.env` file in the root directory:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=asfar_travel
   PORT=5000
   NODE_ENV=development
   ```

### Step 3: Run the Application

**Option 1: Run Both Together (Recommended)**
```bash
npm run dev
```

**Option 2: Run Separately**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
cd client
npm start
```

### Step 4: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Troubleshooting

### Database Connection Issues

1. Check MySQL is running:
   ```bash
   mysql -u root -p -e "SELECT 1"
   ```

2. Verify database exists:
   ```bash
   mysql -u root -p -e "SHOW DATABASES LIKE 'asfar_travel'"
   ```

3. Check .env file has correct credentials

### Port Already in Use

If port 3000 or 5000 is in use:
- Change `PORT` in `.env` (backend)
- Set `PORT` environment variable for React (frontend)

### Module Not Found Errors

Delete `node_modules` and reinstall:
```bash
rm -rf node_modules client/node_modules
npm install
cd client && npm install
```

## Production Build

```bash
# Build React app
npm run build

# The build folder will be in client/build/
```

## Next Steps

1. Customize colors/branding in `client/tailwind.config.js`
2. Update contact information in components
3. Add actual images from Instagram/Facebook
4. Configure email service for contact form (optional)
5. Set up SSL for production
6. Deploy backend and frontend to hosting services

## Social Media Integration

To embed Instagram/Facebook posts:
1. Get API keys from Facebook/Instagram Graph API
2. Create API endpoints to fetch posts
3. Update Home page to display actual posts

## Adding Content

### Add Packages via Database:
```sql
INSERT INTO packages (title, description, category, destination, duration, price_starting, is_featured)
VALUES ('Package Name', 'Description', 'tourist', 'Destination', '7 days', 1500000, true);
```

### Add Testimonials:
```sql
INSERT INTO testimonials (customer_name, customer_location, service_type, rating, testimonial_text, is_featured)
VALUES ('John Doe', 'Yaoundé', 'Hajj', 5, 'Great service!', true);
```

## Support

For issues or questions, contact:
- Email: contact@asfartravel.cm
- Phone: +237 694 03 30 69
