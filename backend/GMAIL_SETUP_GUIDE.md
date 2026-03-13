# Gmail SMTP Setup Guide for Madhav Excellence

## Steps to Create Gmail App Password

1. **Go to Google Account Settings**
   - Visit: https://myaccount.google.com/
   - Sign in with geeksokgeeks@gmail.com

2. **Enable 2-Step Verification** (if not already enabled)
   - Go to Security section
   - Find "2-Step Verification" and enable it
   - Follow the prompts to set it up

3. **Create App Password**
   - After enabling 2-Step Verification, go back to Security
   - Find "App passwords" (under "How you sign in to Google")
   - Click on "App passwords"
   - Select app: Choose "Mail"
   - Select device: Choose "Other (Custom name)"
   - Enter name: "Madhav Excellence Website"
   - Click "Generate"
   - **Copy the 16-character password** (it will look like: "abcd efgh ijkl mnop")

4. **Add to Backend Environment**
   - Open /app/backend/.env file
   - Add these two lines:
   ```
   GMAIL_USER=geeksokgeeks@gmail.com
   GMAIL_APP_PASSWORD=your_16_character_app_password_here
   ```
   - Replace `your_16_character_app_password_here` with the password from step 3
   - Remove all spaces from the app password

5. **Restart Backend**
   - Run: `sudo supervisorctl restart backend`

## Testing Email Functionality

After setup, when someone books a demo class:
1. They will see a success message on the website
2. You will receive an email at geeksokgeeks@gmail.com with:
   - Student and parent information
   - Contact details (phone and email)
   - Subject and curriculum preferences
   - Booking timestamp and ID

## Troubleshooting

**If emails are not sending:**
1. Check that GMAIL_USER and GMAIL_APP_PASSWORD are correctly set in .env
2. Verify 2-Step Verification is enabled on Gmail account
3. Check backend logs: `tail -f /var/log/supervisor/backend.out.log`
4. Make sure there are no spaces in the app password

**Security Note:**
- Never share your app password
- App password is specific to this application
- You can revoke it anytime from Google Account settings
- Regular Gmail password will not work for SMTP

## Demo Booking Data Storage

All demo bookings are stored in MongoDB database in the `demo_bookings` collection with:
- Student and parent information
- Contact details
- Preferences (subject, curriculum, grade)
- Booking status (pending/contacted/scheduled/completed)
- Timestamp of booking request

You can view all bookings via API: GET /api/demo-bookings
