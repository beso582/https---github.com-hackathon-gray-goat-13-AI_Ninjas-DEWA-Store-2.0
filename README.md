# DEWA Store V2.0

A mobile-first, bilingual (English & Arabic) employee benefits platform for DEWA staff to access exclusive offers from partner vendors.

## 🚀 Quick Start

**Important:** This project requires Node.js 20.19+ or 22.12+

```bash
# Check Node version
node --version

# If needed, upgrade Node.js first (see QUICKSTART.md)

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173`

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Step-by-step setup guide
- **[walkthrough.md](./walkthrough.md)** - Complete implementation walkthrough
- **[implementation_plan.md](./implementation_plan.md)** - Technical architecture
- **[database-setup.sql](./database-setup.sql)** - Database schema script

## 🏗️ Project Structure

```
src/
├── shared/          # Shared components, services, styles
├── employee/        # Employee portal (customers)
├── partner/         # Partner portal (vendors)
└── admin/           # Admin portal (management)
```

## ✨ Features Implemented

### Employee Portal
- ✅ Public landing page
- ✅ Employee login with role verification
- ✅ Offers grid with search
- ✅ Offer details with image carousel
- ✅ Share functionality
- ✅ Bilingual support (EN/AR)
- ✅ Responsive design

### Shared
- ✅ Authentication service
- ✅ Supabase integration
- ✅ i18n (English/Arabic)
- ✅ Protected routes
- ✅ Modern UI design system

## 🔧 Technology Stack

- **Frontend:** React 18 + Vite
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Routing:** React Router v6
- **Internationalization:** i18next
- **Styling:** CSS with CSS Variables

## 🗄️ Database Setup

1. Create Supabase project
2. Run `database-setup.sql` in SQL Editor
3. Create storage bucket: `offer-images` (public)
4. Create admin and employee test users

See [QUICKSTART.md](./QUICKSTART.md) for detailed instructions.

## 🔐 Environment Variables

Create `.env` file:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 👥 User Roles

- **Employee** - Browse and redeem offers (requires admin registration)
- **Partner** - Create and manage offers (self-register, admin approval)
- **Admin** - Manage users, approve partners/offers, system configuration

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop)
- Touch-friendly UI elements
- Optimized for all screen sizes

## 🌍 Bilingual Support

- Full English/Arabic translations
- RTL layout for Arabic
- Language switcher in header
- Persists across sessions

## 🚧 Coming Soon

- Partner portal (registration, dashboard, offer management)
- Admin portal (approvals, employee management, analytics)
- QR code generation for redemption
- Location-based offers (OpenStreetMap)
- Push notifications
- Advanced analytics

## 📝 License

Proprietary - DEWA Internal Use Only

## 🤝 Support

For setup issues, see [QUICKSTART.md](./QUICKSTART.md) troubleshooting section.
