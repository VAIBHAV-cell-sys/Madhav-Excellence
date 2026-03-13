# 📧 IMPORTANT: Gmail Setup Required for Email Notifications

## Current Status
✅ Backend is configured to send demo booking emails to: **geeksokgeeks@gmail.com**
⚠️ Email notifications require Gmail App Password setup

## Quick Setup Steps (5 minutes)

### Step 1: Enable 2-Step Verification
1. Visit: https://myaccount.google.com/security
2. Sign in with **geeksokgeeks@gmail.com**
3. Find "2-Step Verification" and click "Get Started"
4. Follow the prompts to enable it (requires phone verification)

### Step 2: Generate App Password
1. After enabling 2-Step Verification, visit: https://myaccount.google.com/apppasswords
2. You may need to sign in again
3. Select app: **Mail**
4. Select device: **Other (Custom name)**
5. Enter name: **Madhav Excellence Website**
6. Click **Generate**
7. **COPY the 16-character password** (example: `abcd efgh ijkl mnop`)

### Step 3: Add to Environment File
1. Open file: `/app/backend/.env`
2. Find this line:
   ```
   GMAIL_APP_PASSWORD=your_gmail_app_password_here
   ```
3. Replace `your_gmail_app_password_here` with your password
4. **Remove all spaces** - make it: `abcdefghijklmnop`
5. Save the file

### Step 4: Restart Backend
Run this command:
```bash
sudo supervisorctl restart backend
```

## Testing Email Functionality

### Test 1: Submit a Demo Booking
1. Go to your website demo booking form
2. Fill in all details
3. Submit the form
4. Check **geeksokgeeks@gmail.com** inbox for notification email

### Test 2: Check Backend Logs
```bash
tail -f /var/log/supervisor/backend.out.log
```
Look for: `Demo booking email sent successfully`

## What You'll Receive in Email

When someone books a demo, you'll get a professional HTML email with:
- 🎓 Student Information (name, grade, curriculum, subject)
- 👨‍👩‍👧 Parent Contact Details (name, phone, email)
- 📅 Booking timestamp
- 🆔 Unique booking ID
- ⚡ 24-hour response reminder

## Troubleshooting

### "Gmail credentials not configured"
- Check that both GMAIL_USER and GMAIL_APP_PASSWORD are in .env file
- Make sure there are no quotes around the values
- Restart backend after changes

### "Authentication failed"
- Verify 2-Step Verification is enabled
- Regenerate app password if needed
- Ensure no spaces in the app password

### Still not working?
1. Check Gmail account security settings
2. Verify "Less secure app access" is OFF (you're using app password)
3. View backend error logs for details

## Alternative: Manual Notification Checking

If you don't set up Gmail, demo bookings will still be saved to database. You can:
1. View all bookings via API: `GET /api/demo-bookings`
2. Check MongoDB directly
3. Set up email later

## Security Notes
✅ App password is safer than regular password
✅ Can be revoked anytime without changing Gmail password
✅ Only works for SMTP, can't access Gmail account
✅ Never share your app password

---

**Need Help?** Contact support or check Google's guide: https://support.google.com/accounts/answer/185833
