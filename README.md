# MediRoster Pro - THQ Hospital Sillanwali

A comprehensive, AI-powered roster and staff management terminal built for professional hospital administration.

## Deployment on Vercel

Follow these steps to host your application on Vercel:

1. **Push to GitHub**: Ensure your latest code is pushed to a GitHub, GitLab, or Bitbucket repository.
2. **Import Project**: 
   - Log in to your [Vercel Dashboard](https://vercel.com/dashboard).
   - Click **"New Project"** and import your repository.
3. **Configure Environment Variables**:
   - During the import process, expand the **"Environment Variables"** section.
   - Add the following key:
     - `GEMINI_API_KEY`: `AIzaSyDpRLaUXWxzujlbVkcAHDAf3VbQHBVC3FY` (or your preferred key).
4. **Deploy**:
   - Click **"Deploy"**. Vercel will automatically detect the Next.js framework and handle the build process.
5. **Access Terminal**:
   - Once the build is complete, Vercel will provide a production URL (e.g., `medi-roster-pro.vercel.app`).

## Features
- **AI Roster Drafting**: Automated shift distribution using Gemini 2.5 Flash.
- **AI Conflict Detection**: Intelligent scanning for scheduling overlaps and compliance issues.
- **Staff Database**: Secure personnel records with PIN protection.
- **Vacancy Tracking**: Formal, document-style vacancy position reporting.
- **Liquid Aesthetic**: High-speed, high-contrast black & white terminal interface.

## Local Development
```bash
npm install
npm run dev
```

## System Credentials (Default)
- **Operator ID**: `admin`
- **Security Token**: `thq123`
- **Staff DB PIN**: `1234` (Changeable in Settings)