# MediRoster Pro - THQ Hospital Sillanwali

A comprehensive, AI-powered roster and staff management terminal built for professional hospital administration.

## 🚀 Deployment on Vercel (Step-by-Step)

Follow these steps to host your terminal for free on Vercel:

1. **Prepare Your Code**: Ensure all your latest changes are pushed to a repository on GitHub.
2. **Import to Vercel**: 
   - Log in to [Vercel](https://vercel.com).
   - Click **"Add New"** then **"Project"**.
   - Import your GitHub repository.
3. **Set Environment Variables**:
   - Scroll down to the **"Environment Variables"** section.
   - Add the following key:
     - **Name**: `GEMINI_API_KEY`
     - **Value**: `AIzaSyDpRLaUXWxzujlbVkcAHDAf3VbQHBVC3FY`
   - Click **"Add"**.
4. **Deploy**:
   - Click **"Deploy"**. Vercel will build the app and give you a live URL.

## 🛠 Features
- **AI Roster Drafting**: Automated shift distribution using Gemini 2.5 Flash.
- **AI Conflict Detection**: Intelligent scanning for scheduling overlaps and compliance.
- **Staff Database**: Secure personnel records with PIN protection (Default PIN: `1234`).
- **Vacancy Tracking**: Formal, government-style document reporting.
- **Employment Modes**: Filter staff by Regular, Contract, Adhoc, etc.
- **Liquid Aesthetic**: High-speed, high-contrast terminal interface.

## 🔑 Default Credentials
- **Operator ID**: `admin`
- **Security Token**: `thq123`
- **Staff PIN**: `1234` (Changeable in Settings)

## 💻 Local Development
```bash
npm install
npm run dev
```
