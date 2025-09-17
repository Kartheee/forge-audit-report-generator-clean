# FORGE Audit Report Generator

A comprehensive audit report generator that creates professional Word documents with findings, action items, and detailed analysis.

## Features

- **Dynamic Findings Management**: Add, edit, and manage audit findings with automatic numbering
- **Action Items Tracking**: Create and track action items for each finding
- **AI Enhancement**: Built-in AI enhancement for content improvement
- **Professional Word Export**: Generate formatted Word documents (.docx)
- **Responsive UI**: Modern, user-friendly interface

## Technology Stack

- **Backend**: Node.js with Express
- **Frontend**: HTML, CSS, JavaScript
- **Document Generation**: docx library
- **AI Integration**: AWS Bedrock (optional)

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Environment Variables**
   Create a `.env` file with:
   ```
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   AWS_REGION=us-east-1
   PORT=3000
   NODE_ENV=production
   ```

3. **Start the Application**
   ```bash
   npm start
   ```

4. **Access the Application**
   Open http://localhost:3000 in your browser

## Deployment

This application is designed to be deployed on AWS App Runner or any Node.js hosting platform.

### AWS App Runner Deployment

1. Connect your GitHub repository to App Runner
2. Set environment variables in App Runner console
3. Deploy automatically

## Security

- No hardcoded credentials
- Environment variable configuration
- Secure AWS integration

## License

Internal use only.