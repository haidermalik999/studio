# Deployment Guide: Pushing to GitHub

Since I am an AI, I cannot access your GitHub account directly. Use these steps to push your code from your local machine or terminal:

### 1. Initialize Git (If not done)
```bash
git init
```

### 2. Create a Repository on GitHub
Go to [github.com/new](https://github.com/new) and create a repository named `medi-roster-pro`. Do **not** initialize it with a README.

### 3. Link Your Remote Repository
Copy the URL of your new GitHub repo and run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/medi-roster-pro.git
```
*(Replace YOUR_USERNAME with your actual GitHub username)*

### 4. Stage and Commit
```bash
git add .
git commit -m "Initial Terminal Deployment"
```

### 5. Push to GitHub
```bash
git branch -M main
git push -u origin main
```

### 6. Connect to Vercel
1. Go to the [Vercel Dashboard](https://vercel.com).
2. Click **"New Project"**.
3. Select your `medi-roster-pro` repository.
4. **Crucial**: Under "Environment Variables", add:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: `AIzaSyDpRLaUXWxzujlbVkcAHDAf3VbQHBVC3FY`
5. Click **"Deploy"**.

Your terminal will be live at `https://medi-roster-pro.vercel.app`!
