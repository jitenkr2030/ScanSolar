# Deployment Guide

This guide covers various deployment options for ScanSolar.

## 🚀 Quick Deploy (Vercel)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/jitenkr2030/ScanSolar)

1. Click the "Deploy with Vercel" button above
2. Connect your GitHub account
3. Configure environment variables
4. Deploy!

## 🐳 Docker Deployment

### Build Docker Image

```bash
docker build -t scansolar .
```

### Run with Docker Compose

```yaml
# docker-compose.yml
version: '3.8'
services:
  scansolar:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=file:./db/custom.db
      - NEXTAUTH_SECRET=your-secret-key
    volumes:
      - ./db:/app/db
```

```bash
docker-compose up -d
```

## 🌐 Traditional Hosting

### Prerequisites

- Node.js 18+
- PM2 (for process management)
- Nginx (reverse proxy, optional)

### Deployment Steps

1. **Clone and Build**
   ```bash
   git clone https://github.com/jitenkr2030/ScanSolar.git
   cd ScanSolar
   bun install
   bun run build
   ```

2. **Setup Environment**
   ```bash
   cp .env.example .env
   # Edit .env with production values
   ```

3. **Setup Database**
   ```bash
   bun run db:push
   bun run db:generate
   ```

4. **Start with PM2**
   ```bash
   pm2 start bun --name "scansolar" -- start
   pm2 save
   pm2 startup
   ```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## ☁️ Cloud Platforms

### AWS Amplify

1. Connect your GitHub repository to AWS Amplify
2. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install -g bun
           - bun install
       build:
         commands:
           - bun run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
3. Set environment variables in Amplify console
4. Deploy

### Netlify

1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`
3. Set environment variables
4. Deploy

### Railway

1. Connect GitHub repository to Railway
2. Railway will automatically detect Next.js
3. Set environment variables
4. Deploy

## 🔧 Environment Configuration

### Production Environment Variables

```env
# Required
DATABASE_URL="file:./db/custom.db"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret-key"

# Optional but recommended
NODE_ENV="production"

# External services
WEATHER_API_KEY="your-weather-api-key"
NOTIFICATION_SERVICE_URL="your-notification-webhook"

# Analytics
GOOGLE_ANALYTICS_ID="your-ga-id"
SENTRY_DSN="your-sentry-dsn"
```

## 📊 Monitoring

### Health Check

Add a health check endpoint:

```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString() 
  })
}
```

### Logging

Consider using a logging service:

```typescript
// lib/logger.ts
export const logger = {
  info: (message: string, meta?: any) => {
    console.log(JSON.stringify({ level: 'info', message, meta }))
  },
  error: (message: string, error?: any) => {
    console.error(JSON.stringify({ level: 'error', message, error }))
  }
}
```

## 🔒 Security Considerations

1. **Environment Variables**: Never commit secrets to git
2. **Database**: Use PostgreSQL for production
3. **HTTPS**: Always use SSL in production
4. **Rate Limiting**: Implement API rate limiting
5. **CORS**: Configure proper CORS settings

## 🚀 Performance Optimization

1. **Database Optimization**: Use connection pooling
2. **Caching**: Implement Redis for session storage
3. **CDN**: Use CDN for static assets
4. **Images**: Optimize images and use next/image
5. **Code Splitting**: Leverage Next.js automatic code splitting

## 📈 Scaling

### Horizontal Scaling

- Load balancer configuration
- Multiple app instances
- Database read replicas
- Microservices architecture

### Database Scaling

- Migrate from SQLite to PostgreSQL
- Implement connection pooling
- Consider database sharding for large datasets

## 🔍 Troubleshooting

### Common Issues

1. **Build Failures**: Check Node.js version compatibility
2. **Database Issues**: Verify DATABASE_URL and permissions
3. **Memory Issues**: Increase Node.js memory limit
4. **API Timeouts**: Configure proper timeout values

### Debug Mode

Enable debug logging:

```env
DEBUG=*
NODE_ENV=development
```

## 📞 Support

For deployment issues:

1. Check [GitHub Issues](https://github.com/jitenkr2030/ScanSolar/issues)
2. Review [Documentation](https://github.com/jitenkr2030/ScanSolar/wiki)
3. Contact support team

---

**Note**: This guide covers common deployment scenarios. Adjust based on your specific hosting provider and requirements.