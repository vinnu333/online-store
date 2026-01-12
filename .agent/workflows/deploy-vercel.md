---
description: How to deploy the SUV Saree Store to Vercel
---

Follow these steps to deploy your luxury saree store to Vercel:

### 1. Push your code to GitHub
If you haven't already, initialize a git repository and push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Connect to Vercel
1.  Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
2.  Click **"Add New..."** and select **"Project"**.
3.  Import the repository you just pushed.

### 4. Configure Environment Variables
Before clicking "Deploy", scroll down to the **Environment Variables** section and add the following keys from your local `.env.local`:

| Key | Value (Example) |
| :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `your-anon-key-here` |
| `NEXT_PUBLIC_ADMIN_PIN` | `5678` (or your chosen 4-digit PIN) |

### 5. Deploy
1.  Click **"Deploy"**.
2.  Vercel will build your project using `npm run build`.
3.  Once finished, you will receive a production URL (e.g., `https://online-store.vercel.app`).

### 6. Update Supabase (Site URL)
If you are using Supabase Auth (email confirmations, etc.):
1.  Go to your Supabase Dashboard.
2.  Navigate to **Authentication > URL Configuration**.
3.  Add your Vercel URL as the **Site URL**.
