# Cloud Functions for Firebase

This project contains a Firebase Cloud Function for handling email triggers.

## Prerequisites
- [Node.js](https://nodejs.org/) (v14 or later recommended)
- [Firebase CLI](https://firebase.google.com/docs/cli)
- A Firebase project (create one at [Firebase Console](https://console.firebase.google.com/))

## Setup

1. **Clone the repository** (if not already):
   ```bash
   git clone https://github.com/MAsad961/Cloud-Functions-for-Firebase.git
   cd Cloud-Functions-for-Firebase
   ```

2. **Install dependencies:**
   ```bash
   cd functions
   npm install
   ```

3. **Configure Firebase:**
   - Log in to Firebase:
     ```bash
     firebase login
     ```
   - Initialize Firebase in your project directory (if not already):
     ```bash
     firebase init
     ```
   - Make sure to select "Functions" and associate with your Firebase project.

## Deploy to Firebase

To deploy your function to Firebase Cloud Functions:
```bash
firebase deploy --only functions
```

## Project Structure

- `firebase.json` - Firebase project configuration
- `functions/` - Cloud Functions source code
  - `index.js` - Main function code
  - `package.json` - Node.js dependencies and scripts


## Environment Variables (.env)

To send emails, you need to provide your email credentials. Create a `.env` file inside the `functions/` directory with the following keys:

```env
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password_or_app_password
```

- `EMAIL_USER`: The email address used to send emails (e.g., your Gmail address).
- `EMAIL_PASS`: The password or app password for the email account.

**Security Note:**
- Never commit your real `.env` file to version control. Add `.env` to your `.gitignore`.
- For production, consider using Firebase environment config or Secret Manager for sensitive values.

## Useful Commands
- Install dependencies: `npm install`
- Deploy functions: `firebase deploy --only functions`

## Resources
- [Firebase Functions Documentation](https://firebase.google.com/docs/functions)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)
