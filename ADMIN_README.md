# AI-DL Virtual Lab - Admin Portal

## 🎯 Quick Start

### For the Developer

1. **Deploy the application** to your hosting platform
2. **Create admin account** in Supabase:
   - Go to Supabase Dashboard → Authentication → Users
   - Click "Add User"
   - Enter email and password
   - Copy the User ID (UUID)
   - Run `scripts/create-admin.sql` with that UUID

3. **Share credentials** with Sir:
   - URL: `https://your-domain.com/admin/login`
   - Email: (from step 2)
   - Password: (from step 2)

4. **Initial setup** (Sir does this):
   - Log in to admin portal
   - Go to Experiments → Click "Sync All Experiments"
   - Start adding theory content

### For the Administrator (Sir)

1. **Login**: Visit `/admin/login` with your credentials
2. **Sync**: Go to Experiments → "Sync All Experiments" (one-time only)
3. **Edit Theory**: Select experiment → Add sections → Publish
4. **Add Questions**: Go to Assessments → Select experiment → Add questions
5. **View Changes**: Check Activity Logs to see your edits

---

## 📚 Documentation

- **[ADMIN_SETUP.md](./ADMIN_SETUP.md)** - Complete administrator guide
- **[IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md)** - Technical details
- **[scripts/create-admin.sql](./scripts/create-admin.sql)** - SQL script for creating admin accounts

---

## 🔐 Security

✅ **Authentication**: Supabase Auth
✅ **Authorization**: Role-based (admin/student)
✅ **Database**: Row Level Security (RLS) enabled
✅ **Secrets**: Environment variables only
✅ **Sessions**: Automatic refresh and expiration

---

## 🗂️ Admin Routes

| Route | Purpose |
|-------|---------|
| `/admin/login` | Secure login page |
| `/admin` | Dashboard with statistics |
| `/admin/experiments` | Manage experiments |
| `/admin/theory` | Edit theory content |
| `/admin/assessments` | Manage quiz questions |
| `/admin/procedures` | Manage procedures |
| `/admin/analytics` | View analytics |
| `/admin/activity` | Activity logs |
| `/admin/settings` | Account settings |

---

## 🎨 Features

### Content Management
- ✅ **46 Experiments** ready to manage
- ✅ **Theory Editor** with rich content support
- ✅ **Assessment Builder** for quizzes
- ✅ **Draft/Publish Workflow** for safe editing
- ✅ **Activity Logging** for audit trail

### Security Features
- ✅ Students cannot access admin portal
- ✅ Draft content stays private
- ✅ Correct answers hidden until submission
- ✅ All database operations logged

### Student Integration
- ✅ Published CMS content appears on experiment pages
- ✅ Fallback to hardcoded content when CMS empty
- ✅ Seamless experience for students

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Language**: TypeScript
- **Styling**: Tailwind CSS (via existing design system)

---

## 📋 Database Tables

1. **cms_experiments** - Experiment metadata
2. **cms_theory_sections** - Theory content
3. **cms_procedures** - Procedure steps
4. **cms_test_questions** - Quiz questions
5. **cms_website_settings** - Global settings
6. **admin_activity_logs** - Audit trail
7. **profiles** - User accounts with roles

All tables have Row Level Security (RLS) enabled.

---

## 🚀 Deployment Checklist

- [ ] Deploy application to hosting
- [ ] Verify `.env.local` has Supabase credentials
- [ ] Database migrations applied
- [ ] Create admin account using `scripts/create-admin.sql`
- [ ] Test admin login
- [ ] Sync experiments
- [ ] Add sample theory content
- [ ] Verify student view shows published content

---

## 🐛 Troubleshooting

### Cannot access admin portal
- Check user role is 'admin' in profiles table
- Verify user is confirmed in Supabase Auth
- Clear browser cookies and try again

### Content not showing for students
- Ensure content status is 'published' (not 'draft')
- Verify experiment is synced to database
- Hard refresh student page (Ctrl+F5)

### Build errors
- Run `npm run build` to check for TypeScript errors
- Verify all dependencies installed (`npm install`)

---

## 📞 Support

For technical issues:
1. Check [ADMIN_SETUP.md](./ADMIN_SETUP.md) troubleshooting section
2. Review Activity Logs in admin portal
3. Check Supabase logs in dashboard
4. Contact development team

---

## 📄 License

Part of the AI-DL Virtual Lab project
Bharatiya Vidya Bhavan's Sardar Patel Institute of Technology

---

**Version**: 1.0
**Last Updated**: December 2024
**Status**: Production Ready ✅
