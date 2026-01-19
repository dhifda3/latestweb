# 🚀 Quick Start Guide - ASFAR TRAVEL Website

## Step-by-Step Instructions to Run the Project

### **Step 1: Install Dependencies**

Open your terminal in the project root and run:

```bash
npm run install-all
```

This will install dependencies for both the backend (root) and frontend (client) folders.

**What this does:**
- Installs backend dependencies (Express, MySQL, etc.)
- Installs frontend dependencies (React, Tailwind CSS, etc.)

---

### **Step 2: Set Up MySQL Database**

**Option A: Using MySQL Command Line**
```bash
mysql -u root -p < server/config/database.sql
```
(Enter your MySQL password when prompted)

**Option B: Manual Setup**
1. Open MySQL (phpMyAdmin, MySQL Workbench, or command line)
2. Run this SQL:
   ```sql
   CREATE DATABASE asfar_travel;
   USE asfar_travel;
   SOURCE server/config/database.sql;
   ```
   Or manually copy/paste the contents of `server/config/database.sql`

**Update `.env` file** (already created, but check your MySQL password):
- Open `.env` file in root directory
- Update `DB_PASSWORD` if you have a MySQL password
- If no password, leave it empty: `DB_PASSWORD=`

---

### **Step 3: Run the Project**

**Easiest way - Run both frontend and backend together:**
```bash
npm run dev
```

**Alternative - Run separately (if needed):**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run client
```

---

### **Step 4: Open Your Browser**

Once running, the app will automatically open at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

You should see the ASFAR TRAVEL website homepage!

---

## ⚠️ Common Issues & Solutions

### **"Module not found" errors**
```bash
# Delete node_modules and reinstall
rm -rf node_modules client/node_modules
npm run install-all
```

### **Database connection error**
- Check MySQL is running: Open XAMPP/WAMP/MySQL service
- Verify `.env` file has correct database credentials
- Make sure database `asfar_travel` exists

### **Port 3000 or 5000 already in use**
- Close other applications using these ports
- Or change PORT in `.env` file (for backend)
- Or set PORT for React: `set PORT=3001 && npm run client` (Windows)

### **Tailwind CSS not working**
Make sure you installed all dependencies with `npm run install-all`

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- ✅ **Node.js** installed (v14 or higher) - Download from nodejs.org
- ✅ **MySQL** installed and running - Download from mysql.com or use XAMPP/WAMP
- ✅ **npm** (comes with Node.js)

---

## 🎯 What You'll See

When you run `npm run dev`, you should see:
1. Backend server starting on port 5000
2. Frontend React app compiling and starting on port 3000
3. Browser automatically opening to http://localhost:3000
4. The ASFAR TRAVEL homepage with hero section, services, and more!

---

## 📞 Need Help?

If you encounter any issues:
1. Check that MySQL is running
2. Verify `.env` file has correct database credentials
3. Make sure all dependencies are installed (`npm run install-all`)
4. Check console for error messages

---

## Next Steps After Running

1. **Browse the website** - Navigate through all pages
2. **Test the contact form** - Submit a test message
3. **View packages** - Check the packages from database
4. **Customize content** - Add your own images and content
