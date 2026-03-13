# 🎯 Complete Guide: Getting Demo Booking Notifications

You now have **TWO WAYS** to get demo booking information:

---

## Option 1: Admin Dashboard (Available Now! ✅)

### Access Your Admin Dashboard
**URL:** `https://madhav-excellence.preview.emergentagent.com/admin`

### Features:
- ✅ View all demo bookings in real-time
- ✅ See student & parent information
- ✅ Contact details (phone & email - clickable)
- ✅ Booking status tracking
- ✅ Refresh button to check for new bookings
- ✅ Statistics (total, pending, contacted, scheduled)

### How to Use:
1. Open: `https://madhav-excellence.preview.emergentagent.com/admin`
2. You'll see a dashboard with all bookings
3. Click phone numbers to call directly
4. Click emails to send messages
5. Use "Refresh" button to check for new bookings

**Bookmark this URL** for easy access! 📌

---

## Option 2: Email Notifications (Setup Required)

Get instant email notifications at **geeksokgeeks@gmail.com** when someone books a demo.

### Setup Steps (5 minutes):

#### Step 1: Enable 2-Step Verification
1. Visit: https://myaccount.google.com/security
2. Sign in with **geeksokgeeks@gmail.com**
3. Find "2-Step Verification" → Click "Get Started"
4. Follow prompts (requires phone number)

#### Step 2: Create App Password
1. Visit: https://myaccount.google.com/apppasswords
2. Sign in again if needed
3. Select app: **Mail**
4. Select device: **Other (Custom name)**
5. Enter: **Madhav Excellence Website**
6. Click **Generate**
7. **COPY** the 16-character password (looks like: `abcd efgh ijkl mnop`)

#### Step 3: Configure Backend
Open file: `/app/backend/.env`

Find this line:
```
GMAIL_APP_PASSWORD=your_gmail_app_password_here
```

Replace with your password (remove all spaces):
```
GMAIL_APP_PASSWORD=abcdefghijklmnop
```

Save the file.

#### Step 4: Restart Backend
```bash
sudo supervisorctl restart backend
```

### What You'll Receive:
Professional HTML email with:
- 🎓 Student name, grade, curriculum, subject
- 👨‍👩‍👧 Parent name, phone, email
- 📅 Booking date & time
- 🆔 Unique booking ID
- ⚡ 24-hour response reminder

---

## Recommended Workflow

### Daily Routine:
1. **Morning**: Check admin dashboard at `/admin`
2. **Throughout day**: Receive email notifications (if setup)
3. **Evening**: Review all bookings on dashboard

### When New Booking Arrives:
1. **Immediate**: Email notification (if setup) OR refresh dashboard
2. **Within 24 hours**: Call/email the parent
3. **Update**: Mark booking status (pending → contacted → scheduled)

---

## Which Option is Better?

| Feature | Admin Dashboard | Email Notifications |
|---------|----------------|---------------------|
| Setup Time | ✅ **Ready now** | ⏰ 5 minutes setup |
| Real-time | ✅ Refresh anytime | ✅ Instant email |
| Full Details | ✅ Complete view | ✅ Complete email |
| Historical Data | ✅ All bookings | ❌ Only new ones |
| Mobile Access | ✅ Any device | ✅ Gmail app |

**Best Approach:** Use BOTH
- Admin Dashboard: Main tracking system
- Email: Instant alerts for new bookings

---

## Troubleshooting

### Admin Dashboard Issues

**"Can't see bookings"**
- Click Refresh button
- Check if form submissions are working
- View browser console for errors

**"Page not loading"**
- Clear browser cache
- Try different browser
- Check URL: `/admin` (not `/admin/`)

### Email Issues

**"Not receiving emails"**
- Verify app password is set correctly in .env
- Check spam/junk folder
- Restart backend: `sudo supervisorctl restart backend`
- Check logs: `tail -f /var/log/supervisor/backend.out.log`

**"Invalid credentials error"**
- Make sure 2-Step Verification is enabled
- Regenerate app password
- Remove all spaces from password in .env

---

## Quick Links

- **Admin Dashboard**: https://madhav-excellence.preview.emergentagent.com/admin
- **Main Website**: https://madhav-excellence.preview.emergentagent.com
- **Gmail Security**: https://myaccount.google.com/security
- **App Passwords**: https://myaccount.google.com/apppasswords

---

## Support

**Backend Logs**:
```bash
tail -f /var/log/supervisor/backend.out.log
```

**Check Database**:
```bash
# View all bookings
curl https://madhav-excellence.preview.emergentagent.com/api/demo-bookings
```

**Test Email Function**:
After setup, submit a test booking and check:
1. Admin dashboard shows it
2. Email arrives at geeksokgeeks@gmail.com
3. Backend logs show "Demo booking email sent successfully"

---

**Last Updated**: Today
**Your Contact**: geeksokgeeks@gmail.com | +91 92755 45964 | +91 86074 48088
