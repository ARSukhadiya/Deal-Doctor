# 🚀 Deal Doctor - Deployment Guide

## Overview

This guide covers various deployment options for the Deal Doctor application, from local development to production environments. The application is designed as a static web application that can be deployed to multiple platforms.

## Prerequisites

### System Requirements
- **Node.js** 14+ (for build tools)
- **Python** 3.7+ (for local development server)
- **Git** (for version control)
- **Modern Web Browser** (Chrome, Firefox, Safari, Edge)

### API Requirements
- **HubSpot Account** with API access
- **OpenAI API Key** for AI functionality
- **Valid API Tokens** with proper permissions

## Local Development Deployment

### Quick Start
```bash
# Clone the repository
git clone https://github.com/yourusername/Deal-Doctor.git
cd Deal-Doctor

# Start local server
python -m http.server 8000

# Access application
open http://localhost:8000/main.html
```

### Alternative Local Servers

#### Python HTTP Server (Default)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Node.js HTTP Server
```bash
# Install http-server globally
npm install -g http-server

# Start server
http-server -p 8000 -o
```

#### Live Server (VS Code Extension)
```json
// .vscode/settings.json
{
  "liveServer.settings.port": 8000,
  "liveServer.settings.root": "/",
  "liveServer.settings.openBrowser": true
}
```

## Static Hosting Deployment

### Netlify Deployment

#### Method 1: Drag & Drop
1. **Build the project** (if using build tools)
2. **Drag the project folder** to Netlify dashboard
3. **Configure settings**:
   ```toml
   # netlify.toml
   [build]
     publish = "."
     command = ""

   [[headers]]
     for = "/*"
     [headers.values]
       X-Frame-Options = "DENY"
       X-XSS-Protection = "1; mode=block"
       X-Content-Type-Options = "nosniff"
   ```

#### Method 2: Git Integration
```bash
# Connect GitHub repository
1. Go to Netlify dashboard
2. Click "New site from Git"
3. Choose GitHub repository
4. Configure build settings
5. Deploy automatically
```

#### Environment Variables
```bash
# Netlify Environment Variables
HUBSPOT_CLIENT_ID=your_hubspot_client_id
OPENAI_API_URL=https://api.openai.com/v1
```

### Vercel Deployment

#### CLI Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? [your-account]
# - Link to existing project? N
# - Project name? deal-doctor
# - Directory? ./
```

#### Configuration File
```json
// vercel.json
{
  "version": 2,
  "builds": [
    {
      "src": "main.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/main.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

### GitHub Pages Deployment

#### Manual Deployment
```bash
# Create gh-pages branch
git checkout -b gh-pages

# Add files
git add .
git commit -m "Deploy to GitHub Pages"

# Push to GitHub
git push origin gh-pages

# Configure in repository settings
# Settings > Pages > Source: Deploy from branch
```

#### GitHub Actions (Automated)
```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: .
```

## Cloud Platform Deployment

### AWS S3 + CloudFront

#### S3 Bucket Setup
```bash
# Create S3 bucket
aws s3 mb s3://deal-doctor-app

# Configure for static website hosting
aws s3 website s3://deal-doctor-app --index-document main.html

# Upload files
aws s3 sync . s3://deal-doctor-app --exclude ".git/*" --exclude "*.md"

# Set bucket policy for public read
aws s3api put-bucket-policy --bucket deal-doctor-app --policy file://bucket-policy.json
```

#### Bucket Policy
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::deal-doctor-app/*"
    }
  ]
}
```

#### CloudFront Distribution
```bash
# Create CloudFront distribution
aws cloudfront create-distribution \
  --distribution-config file://cloudfront-config.json
```

### Google Cloud Storage

#### Bucket Setup
```bash
# Create bucket
gsutil mb gs://deal-doctor-app

# Make bucket public
gsutil iam ch allUsers:objectViewer gs://deal-doctor-app

# Upload files
gsutil -m cp -r . gs://deal-doctor-app/

# Configure website
gsutil web set -m main.html gs://deal-doctor-app
```

### Azure Blob Storage

#### Container Setup
```bash
# Create storage account
az storage account create --name dealdoctor --resource-group myResourceGroup --location eastus --sku Standard_LRS

# Create container
az storage container create --name web --account-name dealdoctor

# Upload files
az storage blob upload-batch --source . --destination web --account-name dealdoctor

# Configure static website
az storage blob service-properties update --account-name dealdoctor --static-website --index-document main.html
```

## Container Deployment

### Docker Deployment

#### Dockerfile
```dockerfile
# Dockerfile
FROM nginx:alpine

# Copy application files
COPY . /usr/share/nginx/html/

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
```

#### Nginx Configuration
```nginx
# nginx.conf
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;
    
    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index main.html;
        
        location / {
            try_files $uri $uri/ /main.html;
        }
        
        # Security headers
        add_header X-Frame-Options "DENY" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
        
        # Cache static assets
        location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

#### Build and Run
```bash
# Build image
docker build -t deal-doctor .

# Run container
docker run -p 8080:80 deal-doctor

# Access application
open http://localhost:8080
```

### Kubernetes Deployment

#### Deployment YAML
```yaml
# k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: deal-doctor
spec:
  replicas: 3
  selector:
    matchLabels:
      app: deal-doctor
  template:
    metadata:
      labels:
        app: deal-doctor
    spec:
      containers:
      - name: deal-doctor
        image: deal-doctor:latest
        ports:
        - containerPort: 80
        resources:
          requests:
            memory: "64Mi"
            cpu: "50m"
          limits:
            memory: "128Mi"
            cpu: "100m"
---
apiVersion: v1
kind: Service
metadata:
  name: deal-doctor-service
spec:
  selector:
    app: deal-doctor
  ports:
  - port: 80
    targetPort: 80
  type: LoadBalancer
```

#### Deploy to Kubernetes
```bash
# Apply deployment
kubectl apply -f k8s/deployment.yaml

# Check status
kubectl get pods
kubectl get services

# Access application
kubectl port-forward service/deal-doctor-service 8080:80
```

## Production Considerations

### Security Configuration

#### HTTPS Setup
```nginx
# SSL configuration for nginx
server {
    listen 443 ssl http2;
    server_name deal-doctor.com;
    
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    ssl_prefer_server_ciphers off;
    
    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "DENY" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
}
```

#### Content Security Policy
```html
<!-- Add to main.html head section -->
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://api.openai.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  connect-src 'self' https://api.hubapi.com https://api.openai.com;
  font-src 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
">
```

### Performance Optimization

#### Asset Optimization
```bash
# Minify CSS and JavaScript
npm install -g uglify-js clean-css-cli

# Minify JavaScript
uglifyjs main.js -o main.min.js

# Minify CSS
cleancss -o style.min.css style.css
```

#### Compression Setup
```nginx
# Enable gzip compression
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types
  text/plain
  text/css
  text/xml
  text/javascript
  application/javascript
  application/xml+rss
  application/json;
```

### Monitoring and Analytics

#### Application Monitoring
```javascript
// Add to main.html
<script>
// Performance monitoring
window.addEventListener('load', () => {
  const perfData = performance.getEntriesByType('navigation')[0];
  console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart);
  
  // Send to analytics service
  if (typeof gtag !== 'undefined') {
    gtag('event', 'page_load', {
      'load_time': perfData.loadEventEnd - perfData.loadEventStart
    });
  }
});

// Error tracking
window.addEventListener('error', (event) => {
  console.error('Application error:', event.error);
  // Send to error tracking service
});
</script>
```

#### Google Analytics
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Environment Configuration

#### Environment Variables
```javascript
// config.js
const config = {
  development: {
    hubspotApiUrl: 'https://api.hubapi.com',
    openaiApiUrl: 'https://api.openai.com/v1',
    debug: true
  },
  production: {
    hubspotApiUrl: 'https://api.hubapi.com',
    openaiApiUrl: 'https://api.openai.com/v1',
    debug: false
  }
};

const environment = window.location.hostname === 'localhost' ? 'development' : 'production';
export default config[environment];
```

#### Feature Flags
```javascript
// feature-flags.js
const featureFlags = {
  enableAdvancedAnalytics: process.env.NODE_ENV === 'production',
  enableRealTimeUpdates: true,
  enableAITeamCollaboration: false
};
```

## Deployment Checklist

### Pre-Deployment
- [ ] **Code Review** - All changes reviewed and approved
- [ ] **Testing** - Application tested in staging environment
- [ ] **API Keys** - Valid API keys configured
- [ ] **Security** - Security headers and CSP configured
- [ ] **Performance** - Assets optimized and compressed
- [ ] **Monitoring** - Analytics and error tracking configured

### Deployment
- [ ] **Backup** - Current production version backed up
- [ ] **Deploy** - Application deployed to production
- [ ] **Verify** - Application accessible and functional
- [ ] **Test** - Critical functionality tested
- [ ] **Monitor** - Performance and error monitoring active

### Post-Deployment
- [ ] **Health Check** - Application health verified
- [ ] **Performance** - Load times and performance metrics checked
- [ ] **User Feedback** - Monitor user experience and feedback
- [ ] **Rollback Plan** - Rollback procedure ready if needed

## Troubleshooting

### Common Issues

#### CORS Errors
```javascript
// Solution: Configure CORS headers
// For nginx:
add_header Access-Control-Allow-Origin "*";
add_header Access-Control-Allow-Methods "GET, POST, OPTIONS";
add_header Access-Control-Allow-Headers "Content-Type, Authorization";
```

#### API Rate Limiting
```javascript
// Solution: Implement retry logic with exponential backoff
const retryWithBackoff = async (fn, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429 && i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
        continue;
      }
      throw error;
    }
  }
};
```

#### SSL Certificate Issues
```bash
# Check SSL certificate
openssl s_client -connect deal-doctor.com:443 -servername deal-doctor.com

# Renew certificate (Let's Encrypt)
certbot renew --nginx
```

### Performance Issues

#### Slow Loading
```javascript
// Implement lazy loading
const lazyLoadDeals = async () => {
  const deals = await fetchDeals();
  const chunkedDeals = chunk(deals, 10);
  
  for (const chunk of chunkedDeals) {
    displayDeals(chunk);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
};
```

#### Memory Leaks
```javascript
// Clean up event listeners
const cleanup = () => {
  // Remove event listeners
  window.removeEventListener('resize', handleResize);
  // Clear intervals
  clearInterval(updateInterval);
  // Clear timeouts
  clearTimeout(updateTimeout);
};

window.addEventListener('beforeunload', cleanup);
```

---

**This deployment guide provides comprehensive coverage of all deployment options, from local development to production environments, with security, performance, and monitoring considerations.**
