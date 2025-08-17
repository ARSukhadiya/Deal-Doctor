# 🩺 Deal Doctor

> **AI-Powered Sales Pipeline Diagnostics & Real-Time Sales Assistant**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Platform: Web](https://img.shields.io/badge/Platform-Web-blue.svg)](https://developer.mozilla.org/en-US/docs/Web)
[![API: HubSpot](https://img.shields.io/badge/API-HubSpot-orange.svg)](https://developers.hubspot.com/)
[![AI: OpenAI](https://img.shields.io/badge/AI-OpenAI-green.svg)](https://openai.com/)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/deal-doctor.git
cd deal-doctor

# Start local server
python -m http.server 8000

# Open in browser
open http://localhost:8000/main.html
```

## ✨ Features

### 🎯 Core Capabilities
- **AI-Powered Deal Diagnostics**: Automatically identify at-risk deals and generate actionable insights
- **Real-Time Sales Co-Pilot**: Live call transcription with AI-powered suggestions
- **Objection Crusher**: Generate persuasive rebuttals for common sales objections
- **Auto Email Generator**: Create personalized follow-up emails in multiple styles
- **HubSpot Integration**: Seamless connection to your CRM data
- **Company Knowledge Integration**: Leverage your company's value props and case studies

### 📊 Analytics & Insights
- **Risk Assessment**: AI-powered deal health scoring and risk indicators
- **Engagement Tracking**: Monitor prospect engagement and activity patterns
- **Competitor Analysis**: Detect competitor mentions and competitive threats
- **Win Probability**: Predict deal closure likelihood with confidence scores
- **Actionable Recommendations**: AI-generated next best actions with priority levels

### 🎨 User Experience
- **Modern UI/UX**: Clean, intuitive interface with real-time updates
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-Time Updates**: Live transcription and AI suggestions during calls
- **Mock Mode**: Test features without API keys for demonstration
- **One-Click Actions**: Create HubSpot tasks and send emails directly from the app

## 🏗️ Architecture

### System Overview
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   HubSpot CRM   │◄──►│   Deal Doctor   │◄──►│   OpenAI AI     │
│                 │    │                 │    │                 │
│ • Deals Data    │    │ • Diagnostics   │    │ • Analysis      │
│ • Tasks         │    │ • Co-Pilot      │    │ • Suggestions   │
│ • Contacts      │    │ • Objections    │    │ • Email Gen     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Component Architecture
- **Authentication Layer**: Secure API key management for HubSpot and OpenAI
- **Data Layer**: Real-time deal fetching and company verification
- **AI Layer**: Multi-purpose AI engine for diagnostics, suggestions, and content generation
- **UI Layer**: Responsive dashboard with real-time updates
- **Integration Layer**: Seamless HubSpot task creation and data sync

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Advanced styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Modern async/await patterns and real-time features

### APIs & Integrations
- **HubSpot API**: Deal management, task creation, and company verification
- **OpenAI API**: GPT-4 powered analysis, suggestions, and content generation
- **Web Speech API**: Real-time call transcription and speech recognition

### Development Tools
- **Local Development**: Python HTTP server for rapid prototyping
- **Browser APIs**: Clipboard, Speech Recognition, and modern web features

## 📁 Project Structure

```
Deal-Doctor/
├── main.html                 # Main application file
├── README.md                 # Project overview and quick start
├── docs/                     # Comprehensive documentation
│   ├── ARCHITECTURE.md       # Technical architecture details
│   ├── API.md               # API integration guides
│   ├── DEPLOYMENT.md        # Deployment instructions
│   ├── CONTRIBUTING.md      # Development guidelines
│   ├── PROJECT_OVERVIEW.md  # Business and strategic overview
│   ├── QUICK_START.md       # Step-by-step setup guide
│   └── HUBSPOT_COMPANY_IDENTIFICATION.md # Company verification guide
├── hubspot-verification.js  # HubSpot company verification module
├── poster.html              # Hackathon presentation poster
├── create_poster_image.py   # Poster generation script
└── POSTER_README.md         # Poster usage instructions
```

## ⚙️ Setup & Installation

### Prerequisites
- Modern web browser (Chrome recommended for speech recognition)
- Python 3.x (for local development server)
- HubSpot Private App Access Token
- OpenAI API Key

### API Configuration
1. **HubSpot Setup**:
   - Create a Private App in HubSpot
   - Grant permissions: `crm.objects.deals.read`, `crm.objects.tasks.write`
   - Copy your Private App Access Token

2. **OpenAI Setup**:
   - Sign up for OpenAI API access
   - Generate an API key
   - Ensure sufficient credits for API calls

### Local Development
```bash
# Start development server
python -m http.server 8000

# Access application
http://localhost:8000/main.html
```

## 📖 Usage Guide

### 1. Initial Connection
1. Enter your HubSpot Private App Access Token
2. Enter your OpenAI API Key
3. Optionally add company knowledge (value props, case studies)
4. Click "Connect to HubSpot"
5. Verify company information is displayed correctly

### 2. Deal Analysis
1. View at-risk deals in the left panel
2. Select a deal to analyze
3. Review AI-generated diagnostics and risk factors
4. Examine health metrics and engagement scores
5. Review recommended actions with priority levels

### 3. Real-Time Sales Assistant
1. **Live Call Co-Pilot**:
   - Click "Start Mic" to begin transcription
   - View real-time transcript
   - Get AI-powered suggestions for next steps
   - Copy suggestions or insert into emails

2. **Objection Crusher**:
   - Select common objections or type custom ones
   - Generate persuasive rebuttals
   - Get value reframes and risk mitigation strategies

3. **Auto Email Generator**:
   - Choose email style (concise, consultative, ROI-focused, technical)
   - Add recipient and sender names
   - Generate personalized follow-up emails
   - Copy and send directly from the app

### 4. Action Planning
1. Review AI-generated recommendations
2. Click "Create Tasks in HubSpot" to automate task creation
3. Monitor deal progress and engagement
4. Use insights for sales coaching and pipeline management

### 5. Continuous Monitoring
- Track deal health metrics over time
- Monitor engagement scores and win probabilities
- Review competitor mentions and risk factors
- Update company knowledge for better AI suggestions

## 🔌 API Integration

### HubSpot Integration
- **Authentication**: Private App Access Token
- **Endpoints**: Deals, Tasks, Company Information
- **Features**: Real-time data sync, task automation, company verification

### OpenAI Integration
- **Model**: GPT-4o-mini for optimal performance/cost balance
- **Use Cases**: Deal analysis, content generation, objection handling
- **Features**: Context-aware suggestions, personalized responses

### Web Speech API
- **Browser Support**: Chrome, Edge, Safari
- **Features**: Real-time transcription, continuous listening
- **Integration**: Seamless AI suggestion generation

## 🎨 UI/UX Design

### Design Principles
- **Simplicity**: Clean, uncluttered interface focused on actionable insights
- **Responsiveness**: Mobile-first design that works on all devices
- **Real-time**: Live updates and immediate feedback
- **Accessibility**: High contrast, readable fonts, keyboard navigation

### Color Scheme
- **Primary**: Blue gradient (#667eea to #764ba2)
- **Success**: Green (#28a745)
- **Warning**: Yellow (#ffc107)
- **Danger**: Red (#dc3545)
- **Neutral**: Gray scale (#f8f9fa to #1a1a2e)

### Typography
- **Primary**: System fonts for optimal performance
- **Code**: Monospace for technical content
- **Hierarchy**: Clear heading structure and visual weight

## 🔒 Security Considerations

### API Key Management
- **Client-side Storage**: Keys stored in memory only (not persisted)
- **HTTPS Required**: All API calls use secure connections
- **Token Validation**: Automatic verification of HubSpot account access
- **Scope Limitation**: Minimal required permissions for security

### Data Privacy
- **No Data Storage**: All data processed in real-time
- **Company Verification**: Automatic identification of connected account
- **Transparency**: Clear display of which company's data is being accessed

## 🚀 Deployment Options

### Development
- **Local Server**: Python HTTP server for development
- **Live Reload**: Manual refresh for testing changes
- **Mock Mode**: Test features without API keys

### Production
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **Cloud Platforms**: AWS S3, Google Cloud Storage, Azure Blob Storage
- **Containerization**: Docker for consistent deployment

## 🧪 Testing

### Manual Testing Checklist
- [ ] HubSpot connection and company verification
- [ ] Deal loading and display
- [ ] AI diagnostics generation
- [ ] Real-time transcription
- [ ] Objection rebuttal generation
- [ ] Email generation in all styles
- [ ] Task creation in HubSpot
- [ ] Responsive design on mobile
- [ ] Mock mode functionality

### Automated Testing (Future)
- Unit tests for core functions
- Integration tests for API calls
- E2E tests for user workflows
- Performance testing for AI responses

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](docs/CONTRIBUTING.md) for:
- Development setup instructions
- Coding standards and guidelines
- Testing requirements
- Pull request process

## 🗺️ Roadmap

### Phase 1: Core Features ✅
- [x] HubSpot integration
- [x] AI-powered deal diagnostics
- [x] Real-time sales co-pilot
- [x] Objection crusher
- [x] Auto email generator
- [x] Company verification

### Phase 2: Advanced Analytics
- [ ] Historical trend analysis
- [ ] Predictive deal scoring
- [ ] Team performance insights
- [ ] Custom AI model training
- [ ] Advanced reporting dashboard

### Phase 3: Enterprise Features
- [ ] Multi-tenant support
- [ ] Advanced security features
- [ ] API rate limiting
- [ ] Custom integrations
- [ ] White-label options

### Phase 4: AI Enhancement
- [ ] Custom AI models
- [ ] Voice-to-voice AI assistant
- [ ] Predictive analytics
- [ ] Automated deal coaching
- [ ] Advanced sentiment analysis

## 📞 Support

- **Documentation**: Comprehensive guides in `/docs/`
- **Issues**: Report bugs and feature requests on GitHub
- **Discussions**: Join community discussions for help and ideas

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **HubSpot** for their comprehensive CRM API
- **OpenAI** for powerful AI capabilities
- **Web Speech API** for real-time transcription
- **Open Source Community** for tools and inspiration

---

**Deal Doctor** - Transforming sales with AI-powered insights and real-time assistance. 🚀
