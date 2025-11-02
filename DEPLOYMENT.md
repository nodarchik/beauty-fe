# Deployment Guide

Complete guide for deploying the Beauty Salon Landing Page to production.

## Prerequisites

- Docker and Docker Compose installed
- Domain name configured
- SSL certificate (Let's Encrypt recommended)
- Server with minimum 2GB RAM

## Local Development

### 1. Clone and Setup

```bash
git clone <repository-url>
cd silamazis
npm install
```

### 2. Environment Configuration

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_DEFAULT_TENANT_ID=default-salon
NODE_ENV=development
```

### 3. Run Development Server

```bash
npm run dev
```

Visit: http://localhost:3000/en

## Docker Deployment

### 1. Build Docker Image

```bash
docker build -t beauty-salon-frontend:latest .
```

### 2. Run with Docker

```bash
docker run -d \
  --name beauty-salon \
  -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api \
  -e NEXT_PUBLIC_DEFAULT_TENANT_ID=your-tenant-id \
  beauty-salon-frontend:latest
```

### 3. Using Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f frontend

# Stop services
docker-compose down

# Rebuild and restart
docker-compose up -d --build
```

## Production Deployment Options

### Option 1: Vercel (Recommended for Frontend)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel --prod
```

3. **Configure Environment Variables** in Vercel Dashboard:
   - `NEXT_PUBLIC_API_URL`
   - `NEXT_PUBLIC_DEFAULT_TENANT_ID`

4. **Custom Domain**
   - Add domain in Vercel dashboard
   - Configure DNS records

### Option 2: AWS (EC2 + Docker)

1. **Launch EC2 Instance**
   - Ubuntu 22.04 LTS
   - t3.medium or larger
   - Security group: ports 80, 443, 22

2. **Install Docker**
```bash
sudo apt update
sudo apt install docker.io docker-compose -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
```

3. **Clone Repository**
```bash
git clone <repository-url>
cd silamazis
```

4. **Configure Environment**
```bash
nano .env.production
```

Add:
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_DEFAULT_TENANT_ID=your-tenant-id
NODE_ENV=production
```

5. **Deploy with Docker Compose**
```bash
docker-compose -f docker-compose.prod.yml up -d
```

6. **Setup Nginx Reverse Proxy**
```bash
sudo apt install nginx -y
```

Create `/etc/nginx/sites-available/beauty-salon`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/beauty-salon /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

7. **Setup SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Option 3: DigitalOcean App Platform

1. **Create New App**
   - Connect GitHub repository
   - Select branch (main/master)

2. **Configure Build Settings**
   - Build Command: `npm run build`
   - Run Command: `npm start`

3. **Environment Variables**
   - Add in App Platform dashboard

4. **Deploy**
   - Automatic deployment on git push

### Option 4: Google Cloud Platform (Cloud Run)

1. **Install gcloud CLI**

2. **Build and Push Image**
```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/beauty-salon
```

3. **Deploy to Cloud Run**
```bash
gcloud run deploy beauty-salon \
  --image gcr.io/PROJECT_ID/beauty-salon \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
```

## Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: beauty-salon-frontend
    restart: always
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=${API_URL}
      - NEXT_PUBLIC_DEFAULT_TENANT_ID=${TENANT_ID}
    networks:
      - beauty-salon-network
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"

  nginx:
    image: nginx:alpine
    container_name: beauty-salon-nginx
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - frontend
    networks:
      - beauty-salon-network

networks:
  beauty-salon-network:
    driver: bridge
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_API_URL: ${{ secrets.API_URL }}
          NEXT_PUBLIC_DEFAULT_TENANT_ID: ${{ secrets.TENANT_ID }}

      - name: Build Docker image
        run: docker build -t beauty-salon:${{ github.sha }} .

      - name: Push to registry
        run: |
          echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u ${{ secrets.DOCKER_USERNAME }} --password-stdin
          docker tag beauty-salon:${{ github.sha }} yourusername/beauty-salon:latest
          docker push yourusername/beauty-salon:latest

      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd /opt/beauty-salon
            docker-compose pull
            docker-compose up -d
```

## Monitoring and Logging

### 1. Application Monitoring

Install PM2 for process management:
```bash
npm install -g pm2
pm2 start npm --name "beauty-salon" -- start
pm2 save
pm2 startup
```

### 2. Docker Logs

```bash
# View logs
docker-compose logs -f frontend

# Last 100 lines
docker-compose logs --tail=100 frontend

# Save logs to file
docker-compose logs frontend > logs.txt
```

### 3. Setup Log Rotation

Create `/etc/logrotate.d/beauty-salon`:
```
/var/log/beauty-salon/*.log {
    daily
    missingok
    rotate 14
    compress
    notifempty
    create 0640 www-data www-data
    sharedscripts
}
```

## Performance Optimization

### 1. CDN Setup (Cloudflare)

1. Add site to Cloudflare
2. Update DNS records
3. Enable:
   - Auto Minify (JS, CSS, HTML)
   - Brotli compression
   - HTTP/2
   - Caching

### 2. Image Optimization

Use Next.js Image Optimization:
- Automatic WebP conversion
- Responsive images
- Lazy loading

### 3. Caching Strategy

Nginx caching configuration:
```nginx
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=my_cache:10m max_size=1g inactive=60m;

location / {
    proxy_cache my_cache;
    proxy_cache_valid 200 60m;
    proxy_cache_use_stale error timeout http_500 http_502 http_503 http_504;
}
```

## Security Checklist

- [ ] SSL/TLS certificate installed
- [ ] HTTPS redirect configured
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Environment variables secured
- [ ] Regular security updates
- [ ] Firewall configured
- [ ] SSH key authentication only
- [ ] Regular backups

## Backup Strategy

### 1. Database Backups (When backend is implemented)

```bash
# Daily backup script
#!/bin/bash
BACKUP_DIR="/backups/postgres"
DATE=$(date +%Y%m%d_%H%M%S)
docker exec postgres pg_dump -U postgres beauty_salon > $BACKUP_DIR/backup_$DATE.sql
find $BACKUP_DIR -type f -mtime +7 -delete
```

### 2. Application Backups

```bash
# Backup application files
tar -czf beauty-salon-backup-$(date +%Y%m%d).tar.gz /opt/beauty-salon
```

## Troubleshooting

### Issue: Container won't start

```bash
# Check logs
docker logs beauty-salon-frontend

# Check container status
docker ps -a

# Restart container
docker restart beauty-salon-frontend
```

### Issue: Build fails

```bash
# Clear build cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache
```

### Issue: Port already in use

```bash
# Find process using port
sudo lsof -i :3000

# Kill process
sudo kill -9 <PID>
```

## Rollback Procedure

### Docker Deployment

```bash
# List images
docker images

# Revert to previous image
docker-compose down
docker tag beauty-salon:previous beauty-salon:latest
docker-compose up -d
```

### Vercel Deployment

1. Go to Vercel Dashboard
2. Select deployment
3. Click "Rollback to this deployment"

## Health Checks

### 1. Application Health

Create health check endpoint (to be added):
```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({ status: 'healthy', timestamp: new Date() });
}
```

### 2. Monitoring Script

```bash
#!/bin/bash
URL="https://yourdomain.com/api/health"
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" $URL)

if [ $RESPONSE != "200" ]; then
    echo "Site is down! Response: $RESPONSE"
    # Send alert (email, Slack, etc.)
fi
```

## Cost Optimization

### Vercel
- Free tier: 100GB bandwidth
- Pro: $20/month per member
- Enterprise: Custom pricing

### AWS EC2
- t3.medium: ~$30/month
- + Load balancer: ~$16/month
- + Data transfer: Variable

### DigitalOcean
- Basic Droplet: $12-24/month
- App Platform: $5-12/month

### Google Cloud Run
- Pay per request
- Free tier: 2M requests/month
- ~$5-20/month for small apps

## Post-Deployment Checklist

- [ ] SSL certificate valid
- [ ] All pages loading correctly
- [ ] Language switching works
- [ ] Booking flow functional
- [ ] Forms submitting
- [ ] Images loading
- [ ] Animations working
- [ ] Mobile responsive
- [ ] Performance acceptable (Lighthouse > 90)
- [ ] Analytics configured
- [ ] Error tracking configured
- [ ] Backups scheduled
- [ ] Monitoring alerts set up

## Support and Maintenance

### Regular Tasks

**Daily:**
- Check error logs
- Monitor uptime
- Review analytics

**Weekly:**
- Security updates
- Performance review
- Backup verification

**Monthly:**
- SSL certificate check
- Dependency updates
- Security audit
- Performance optimization

## Contact

For deployment support:
- Email: devops@beautysalon.com
- Slack: #deployment-support

---

**Last Updated**: October 31, 2025


