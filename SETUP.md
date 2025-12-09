# Setup Guide - Health Tracking Dashboard

This guide will walk you through setting up the Health Tracking Dashboard from scratch.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager (comes with Node.js)
- **Git** (for version control)
- A **Memberstack account** (free tier available) - [Sign up here](https://www.memberstack.com/)

## Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd Webflow-Dashboard
```

## Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Recharts (for charts)
- Lucide React (for icons)
- Memberstack React SDK
- And other dependencies

## Step 3: Set Up Memberstack

### 3.1 Create a Memberstack Account

1. Go to [memberstack.com](https://www.memberstack.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### 3.2 Create a New Site

1. In the Memberstack dashboard, click "Create New Site"
2. Give your site a name (e.g., "Health Tracking Dashboard")
3. Choose the plan (Free plan works for development)

### 3.3 Get Your Public Key

1. In your Memberstack site dashboard, go to "Settings"
2. Find the "API Keys" section
3. Copy your **Public Key** (starts with `pk_`)

### 3.4 Configure Environment Variables

1. Copy the `.env.example` file to create `.env.local`:

```bash
cp .env.example .env.local
```

2. Open `.env.local` in your text editor

3. Replace `your_memberstack_public_key_here` with your actual Memberstack public key:

```env
NEXT_PUBLIC_MEMBERSTACK_PUBLIC_KEY=pk_your_actual_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

**Important**: Never commit the `.env.local` file to Git! It's already in `.gitignore`.

## Step 4: Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

You should see output like:

```
  ▲ Next.js 14.2.0
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

## Step 5: Open the Application

Open your web browser and navigate to:

```
http://localhost:3000
```

You should see the Health Tracking Dashboard!

## Step 6: Test Memberstack Integration (Optional)

To test the authentication system:

1. In your Memberstack dashboard, create a test member:
   - Go to "Members" → "Add Member"
   - Enter an email and password
   - Save the member

2. In your app, you can use the Memberstack login modal to test authentication

## Troubleshooting

### Issue: Dependencies won't install

**Solution**: Make sure you're using Node.js v18 or higher:

```bash
node --version
```

If you need to upgrade, download the latest version from [nodejs.org](https://nodejs.org/)

### Issue: Port 3000 is already in use

**Solution**: Either stop the process using port 3000, or run on a different port:

```bash
npm run dev -- -p 3001
```

### Issue: Memberstack not loading

**Solution**:
1. Check that your public key in `.env.local` is correct
2. Make sure the key starts with `pk_`
3. Restart your development server after changing environment variables
4. Check the browser console for any error messages

### Issue: Types/imports not working

**Solution**: Try these commands:

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Restart the dev server
npm run dev
```

### Issue: Styles not loading correctly

**Solution**:
1. Make sure Tailwind CSS is properly configured
2. Check that `globals.css` is imported in `app/layout.tsx`
3. Try rebuilding:

```bash
npm run build
npm run dev
```

## Development Tips

### Hot Reload

The development server supports hot reload. Any changes you make to:
- React components
- TypeScript files
- CSS files

will automatically update in your browser without a full page refresh.

### TypeScript Errors

To check for TypeScript errors without running the full app:

```bash
npm run type-check
```

### Code Linting

To check for code quality issues:

```bash
npm run lint
```

## Building for Production

When you're ready to build for production:

```bash
npm run build
```

This will create an optimized production build in the `.next` folder.

To run the production build locally:

```bash
npm run start
```

## Next Steps

Now that your dashboard is running:

1. **Customize the design** - Edit component files in the `components/` folder
2. **Add your data** - Replace mock data with real API calls
3. **Configure Memberstack** - Set up member permissions and custom fields
4. **Deploy your app** - See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions

## Project Structure Overview

```
Webflow-Dashboard/
├── app/                     # Next.js app directory (routes and layouts)
├── components/              # React components (UI and features)
├── lib/                     # Utility functions and integrations
├── types/                   # TypeScript type definitions
├── public/                  # Static assets (images, fonts, etc.)
├── .env.local              # Your environment variables (not in Git)
├── .env.example            # Template for environment variables
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── next.config.js          # Next.js configuration
```

## Getting Help

If you encounter any issues:

1. Check this setup guide
2. Review the [README.md](./README.md)
3. Check the [CLAUDE.md](./CLAUDE.md) for development guidelines
4. Search for similar issues on GitHub
5. Open a new issue on GitHub with:
   - Your Node.js version (`node --version`)
   - npm version (`npm --version`)
   - Error messages (full stack trace)
   - Steps to reproduce the issue

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Memberstack Documentation](https://docs.memberstack.com/)
- [Recharts Documentation](https://recharts.org/en-US/)

---

Happy coding! 🚀
