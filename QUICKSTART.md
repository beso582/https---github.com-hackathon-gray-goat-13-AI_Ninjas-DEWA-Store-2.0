# DEWA Store V2.0 - Quick Start Guide

## Prerequisites

- [ ] Node.js 20.19+ or 22.12+ installed
- [ ] Supabase account created
- [ ] Supabase project created

## Step 1: Upgrade Node.js

**Check current version:**
```bash
node --version
```

**If version is below 20.19, upgrade:**

### Windows (using NVM):
```bash
# Download NVM from: https://github.com/coreybutler/nvm-windows/releases
# Then run:
nvm install 22
nvm use 22
node --version  # Verify
```

### Or download directly:
Visit [nodejs.org](https://nodejs.org/) and install Node.js 22.x LTS

## Step 2: Setup Supabase Database

1. **Open Supabase Dashboard** → Your Project → SQL Editor

2. **Run database setup script:**
   - Copy contents of `database-setup.sql`
   - Paste into SQL Editor
   - Click "Run"

3. **Create Storage Bucket:**
   - Go to Storage → Create bucket
   - Name: `offer-images`
   - Set to **Public**

4. **Create Admin User:**
   - Go to Authentication → Users → Add user
   - Email: `admin@dewa.gov.ae`
   - Password: (your choice)
   - After creation, copy the User ID
   - Run in SQL Editor:
   ```sql
   INSERT INTO users (id, email, role) VALUES
     ('paste-user-id-here', 'admin@dewa.gov.ae', 'admin');
   ```

5. **Create Test Employee:**
   - Go to Authentication → Users → Add user
   - Email: `employee@dewa.gov.ae`
   - Password: (your choice)
   - After creation, copy the User ID
   - Run in SQL Editor:
   ```sql
   INSERT INTO users (id, email, role) VALUES
     ('paste-employee-user-id', 'employee@dewa.gov.ae', 'employee');
   
   INSERT INTO employees (user_id, employee_id, full_name, email, status) VALUES
     ('paste-employee-user-id', 'EMP001', 'Test Employee', 'employee@dewa.gov.ae', 'active');
   ```

## Step 3: Run the Application

```bash
cd d:\HACKAHON\Hackathon
npm install
npm run dev
```

Open browser to `http://localhost:5173`

## Step 4: Test the Application

1. **Test Landing Page:**
   - Visit `http://localhost:5173`
   - Verify language switcher works
   - Check responsive design

2. **Test Employee Login:**
   - Click "Employee Login"
   - Login with: `employee@dewa.gov.ae`
   - Should redirect to offers page

3. **Test Logout:**
   - Click logout button
   - Should redirect to landing page

## Step 5: Add Sample Data (Optional)

Create a test partner and offer to see the full experience:

```sql
-- Create test partner user in Authentication first, then:
INSERT INTO users (id, email, role) VALUES
  ('partner-user-id', 'partner@example.com', 'partner');

INSERT INTO partners (user_id, company_name, contact_name, email, status) VALUES
  ('partner-user-id', 'Test Store', 'John Doe', 'partner@example.com', 'approved');

-- Create sample offer (replace partner_id and category_id with actual IDs)
INSERT INTO offers (
  partner_id, 
  title_en, 
  title_ar, 
  description_en, 
  description_ar,
  category_id,
  discount_rate,
  valid_from,
  valid_to,
  emirate,
  status
) VALUES (
  'partner-id-from-partners-table',
  '50% Off Electronics',
  'خصم 50٪ على الإلكترونيات',
  'Get 50% discount on all electronics this month!',
  'احصل على خصم 50٪ على جميع الإلكترونيات هذا الشهر!',
  (SELECT id FROM categories WHERE name_en = 'Electronics' LIMIT 1),
  '50% OFF',
  CURRENT_DATE,
  CURRENT_DATE + INTERVAL '30 days',
  ARRAY['Dubai', 'Abu Dhabi'],
  'approved'
);
```

## Troubleshooting

**Issue: "crypto.getRandomValues is not a function"**
- Solution: Upgrade Node.js to 20.19+ or 22.12+

**Issue: "Missing Supabase environment variables"**
- Solution: Check `.env` file exists with correct credentials

**Issue: "Cannot find module"**
- Solution: Run `npm install` again

**Issue: Empty offers page**
- Solution: Add sample offers using SQL above

**Issue: Login fails**
- Solution: Verify user exists in both `auth.users` and `users` table

## Next Steps

After successful setup:
1. Review `walkthrough.md` for detailed documentation
2. Review `implementation_plan.md` for architecture details
3. Start building partner portal
4. Start building admin portal

## Support

Check these files for help:
- `walkthrough.md` - Complete documentation
- `implementation_plan.md` - Technical architecture
- `task.md` - Development checklist
