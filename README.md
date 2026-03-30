# ScanSolar - QR + IoT Solar Panel Monitoring & Maintenance Platform

<div align="center">

![ScanSolar Logo](public/logo.svg)

**A comprehensive solar panel monitoring and maintenance platform combining QR tracking, IoT sensors, and AI-powered predictive analytics.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)

[Live Demo](#) • [Documentation](#documentation) • [Report Bug](#issues) • [Request Feature](#issues)

</div>

## 🌟 Overview

ScanSolar is a production-ready platform designed for solar panel monitoring and maintenance. It serves both residential and commercial clients, providing real-time insights, predictive maintenance, and comprehensive analytics through an intuitive interface.

### Key Features

- 🔍 **QR-Based Panel Identification** - Instant panel access via QR codes
- 📊 **Real-Time IoT Monitoring** - Live sensor data visualization
- 🤖 **AI-Powered Predictive Maintenance** - Proactive issue detection
- 📈 **Comprehensive Analytics** - Performance insights and reporting
- 🔧 **Maintenance Management** - Complete service tracking
- 🚨 **Smart Alert System** - Multi-level notifications
- 💰 **ROI Tracking** - Financial and environmental impact analysis
- 📱 **Responsive Design** - Works on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- Bun or npm/yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/jitenkr2030/ScanSolar.git
   cd ScanSolar
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up the database**
   ```bash
   bun run db:push
   bun run db:generate
   ```

5. **Start the development server**
   ```bash
   bun run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Features in Detail

### 🔍 QR Code Scanning
- **Unique QR Codes**: Each panel has a unique identifier
- **Camera & Manual Entry**: Flexible scanning options
- **Instant Panel Access**: Complete information at your fingertips
- **Mobile Optimized**: Works perfectly on smartphones and tablets

### 📊 Real-Time Monitoring
- **Live Sensor Data**: Voltage, current, power, temperature, sunlight intensity
- **Auto-Updating Charts**: Real-time visualization every 5 seconds
- **Health Scores**: Intelligent panel performance ratings
- **Historical Trends**: 24-hour data retention and analysis

### 🤖 Predictive Maintenance
- **AI Algorithms**: Machine learning-based failure prediction
- **Confidence Scoring**: Reliability indicators for predictions
- **Actionable Recommendations**: Specific maintenance suggestions
- **Timeframe Estimates**: When to take action

### 📈 Analytics Dashboard
- **Energy Production**: Daily, monthly, yearly tracking
- **Revenue Analysis**: Financial performance metrics
- **Environmental Impact**: CO₂ savings and tree equivalents
- **Maintenance Analytics**: Cost analysis and scheduling insights

### 🔧 Maintenance Management
- **Service Logging**: Complete maintenance history
- **Technician Assignment**: Team coordination features
- **Status Tracking**: From scheduled to completed
- **Search & Filtering**: Easy record management

## 🏗️ Architecture

### Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Frontend** | Next.js 16 + TypeScript | React framework with type safety |
| **Styling** | Tailwind CSS 4 + shadcn/ui | Modern, responsive UI components |
| **Database** | SQLite + Prisma ORM | Type-safe database operations |
| **Charts** | Recharts | Interactive data visualizations |
| **Icons** | Lucide React | Consistent iconography |

### Database Schema

```mermaid
erDiagram
    User ||--o{ Site : owns
    Site ||--o{ Panel : contains
    Panel ||--o{ SensorData : generates
    Panel ||--o{ Maintenance : requires
    Panel ||--o{ Alert : triggers
    User ||--o{ Subscription : has
    User ||--o{ Maintenance : performs
```

### API Endpoints

- `GET/POST /api/panels` - Panel management
- `GET /api/panels/qr/[qrCode]` - QR code lookup
- `GET /api/sites` - Site management
- `POST /api/maintenance` - Maintenance logging
- `GET /api/analytics` - Analytics data

## 📱 User Interface

### Main Dashboard
- **Overview Tab**: Panel status and real-time metrics
- **Analytics Tab**: Comprehensive reports and insights
- **Predictions Tab**: AI-powered maintenance alerts

### Key Components
- **Panel Cards**: At-a-glance panel information
- **QR Scanner**: Camera and manual entry modes
- **Real-Time Charts**: Live data visualization
- **Maintenance Logger**: Service tracking interface

## 🔧 Configuration

### Environment Variables

```env
# Database
DATABASE_URL="file:./db/custom.db"

# Next.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Optional: External services
# WEATHER_API_KEY="your-weather-api-key"
# NOTIFICATION_SERVICE_URL="your-notification-webhook"
```

### Database Setup

The platform uses SQLite with Prisma ORM. The schema includes:

- **Users**: Client, technician, and admin roles
- **Sites**: Residential, commercial, industrial locations
- **Panels**: Individual solar panels with QR codes
- **SensorData**: Real-time measurements
- **Maintenance**: Service history and scheduling
- **Alerts**: Intelligent notification system

## 📊 Analytics & Reporting

### Available Reports

1. **Energy Production**
   - Daily generation charts
   - Monthly/Yearly trends
   - Revenue tracking

2. **Performance Analysis**
   - Site efficiency comparisons
   - Panel type performance
   - Status distribution

3. **Maintenance Analytics**
   - Cost analysis by type
   - Schedule adherence
   - Technician performance

4. **Financial Metrics**
   - ROI calculations
   - Profit margins
   - Cost-benefit analysis

### Export Options

- PDF reports
- Excel spreadsheets
- CSV data exports
- Custom date ranges

## 🚀 Deployment

### Production Build

```bash
bun run build
bun run start
```

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN bun install
COPY . .
RUN bun run build
EXPOSE 3000
CMD ["bun", "start"]
```

### Environment Considerations

- **Database**: SQLite for simplicity, easily migratable to PostgreSQL
- **File Storage**: Local storage, configurable for cloud storage
- **Notifications**: Webhook system for integration with notification services

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards

- Use TypeScript for all new code
- Follow ESLint configuration
- Write tests for new features
- Update documentation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation

- [User Guide](docs/user-guide.md)
- [API Documentation](docs/api.md)
- [Deployment Guide](docs/deployment.md)

### Getting Help

- 📧 Email: support@scansolar.com
- 💬 Discord: [Join our community](https://discord.gg/scansolar)
- 🐛 Issues: [GitHub Issues](https://github.com/jitenkr2030/ScanSolar/issues)

## 🗺️ Roadmap

### Version 2.0 (Q2 2024)
- [ ] Mobile app (React Native)
- [ ] Advanced AI predictions
- [ ] Multi-tenant support
- [ ] Integration with solar inverter APIs

### Version 2.1 (Q3 2024)
- [ ] Weather integration
- [ ] Automated reporting
- [ ] Enhanced notification system
- [ ] API rate limiting

### Version 3.0 (Q4 2024)
- [ ] Microservices architecture
- [ ] Real-time collaboration
- [ ] Advanced analytics
- [ ] Enterprise features

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [Recharts](https://recharts.org/) - React chart library

---

<div align="center">

**Built with ❤️ for the solar energy community**

[⭐ Star this repo](https://github.com/jitenkr2030/ScanSolar) • [🐦 Follow us](https://twitter.com/scansolar) • [📧 Newsletter](#)

</div>