# 🚀 Quick Start Guide

## Overview

Get Deal Doctor up and running in minutes! This guide will walk you through setting up the application and using all its features.

## Prerequisites

- **Modern Web Browser**: Chrome (recommended for speech recognition), Firefox, Safari, or Edge
- **Python 3.x**: For local development server
- **HubSpot Account**: With API access
- **OpenAI API Key**: For AI-powered features
- **Microphone**: For real-time call transcription (optional)

## Step 1: Get Your API Keys

### HubSpot Private App Access Token

1. **Log into HubSpot** and go to Settings → Account Setup → Integrations → Private Apps
2. **Create a new Private App**:
   - Click "Create private app"
   - Name it "Deal Doctor"
   - **Grant these permissions**:
     - `crm.objects.deals.read`
     - `crm.objects.tasks.write`
     - `crm.objects.contacts.read`
     - `crm.objects.companies.read`
3. **Copy your Private App Access Token** (starts with `pat-na1-`)

### OpenAI API Key

1. **Visit [OpenAI Platform](https://platform.openai.com/api-keys)**
2. **Create a new API key**:
   - Click "Create new secret key"
   - Name it "Deal Doctor"
   - Copy the key (starts with `sk-`)
3. **Ensure you have credits** in your OpenAI account

## Step 2: Download and Run Deal Doctor

### Option A: Local Development

```bash
# Clone the repository
git clone https://github.com/yourusername/deal-doctor.git
cd deal-doctor

# Start local server
python -m http.server 8000

# Open in browser
open http://localhost:8000/main.html
```

### Option B: Direct File Access

1. **Download** `main.html` to your computer
2. **Double-click** the file to open in your browser
3. **Note**: Some features may be limited without a local server

## Step 3: Connect to Your Data

1. **Enter your API keys**:
   - HubSpot Private App Access Token
   - OpenAI API Key
2. **Add company knowledge** (optional but recommended):
   - Value propositions
   - Case studies
   - Pricing information
   - Common objections and responses

3. **Click "Connect to HubSpot"**
4. **Verify connection**: You should see your company name displayed

## Step 4: Analyze Your Deals

1. **View at-risk deals** in the left panel
2. **Select a deal** to analyze
3. **Review AI-generated insights**:
   - Risk factors and alerts
   - Health metrics
   - Engagement scores
   - Win probability
4. **Examine recommendations** with priority levels

## Step 5: Use Real-Time Sales Assistant

### Live Call Co-Pilot

1. **Select a deal** to provide context
2. **Click "Start Mic"** to begin transcription
3. **Speak naturally** during your call
4. **View real-time transcript** in the left panel
5. **Get AI suggestions** for next steps
6. **Copy suggestions** or insert into emails

### Objection Crusher

1. **Select a deal** for context
2. **Choose a preset objection** or type your own
3. **Click "Generate Rebuttals"**
4. **Review AI-generated responses**:
   - Value reframes
   - Low-risk next steps
   - Social proof and ROI examples

### Auto Email Generator

1. **Choose email style**:
   - **Concise**: Brief and direct
   - **Consultative**: Problem-solving focus
   - **ROI Focused**: Business value emphasis
   - **Technical**: Detailed implementation
2. **Add recipient and sender names**
3. **Click "Generate Email"**
4. **Copy the email** and send from your email client

## Step 6: Take Action

1. **Review AI recommendations** in the diagnostic panel
2. **Click "Create Tasks in HubSpot"** to automate task creation
3. **Monitor deal progress** and engagement
4. **Use insights** for sales coaching and pipeline management

## Understanding the Insights

### Risk Indicators

- **🔴 High Risk**: Deal requires immediate attention
- **🟡 Medium Risk**: Monitor closely and take action
- **🟢 Low Risk**: Deal progressing well

### Health Metrics

- **Engagement Score**: Prospect interaction level (0-100%)
- **Win Probability**: Likelihood of deal closure (0-100%)
- **Days to Close**: Estimated time to completion
- **Competitor Mentions**: Number of competitive references

### Action Priorities

- **High Priority**: Critical actions that must be taken immediately
- **Medium Priority**: Important actions for deal progression
- **Low Priority**: Nice-to-have actions for optimization

## Common Use Cases

### For Sales Managers

1. **Pipeline Review**: Quickly identify at-risk deals
2. **Team Coaching**: Use AI insights for sales training
3. **Forecasting**: Improve accuracy with AI predictions
4. **Performance Monitoring**: Track team engagement and outcomes

### For Account Executives

1. **Deal Preparation**: Get AI-powered insights before calls
2. **Real-time Assistance**: Use Co-Pilot during live calls
3. **Objection Handling**: Generate persuasive responses
4. **Follow-up Automation**: Create personalized emails quickly

### For Sales Operations

1. **Process Optimization**: Identify bottlenecks in sales process
2. **Data Analysis**: Understand deal patterns and trends
3. **Tool Integration**: Seamless HubSpot task creation
4. **Reporting**: Generate insights for leadership

## Troubleshooting

### Connection Issues

**Problem**: "Connection failed" error
- **Solution**: Verify API keys are correct and have proper permissions
- **Check**: HubSpot token starts with `pat-na1-`, OpenAI key starts with `sk-`

**Problem**: "Invalid token" error
- **Solution**: Regenerate your API keys
- **Check**: Ensure keys haven't expired or been revoked

### Data Issues

**Problem**: No deals showing
- **Solution**: Check HubSpot permissions and deal visibility
- **Check**: Ensure deals have win probability < 80%

**Problem**: AI responses not working
- **Solution**: Verify OpenAI API key and account credits
- **Check**: Ensure you have sufficient OpenAI credits

### Performance Issues

**Problem**: Slow loading
- **Solution**: Check internet connection and API response times
- **Check**: Close other browser tabs to free up memory

**Problem**: Speech recognition not working
- **Solution**: Use Chrome browser and allow microphone access
- **Check**: Ensure microphone is connected and working

### Mock Mode

If you're having API issues, you can test features using **Mock Mode**:

1. **Check "Mock AI mode"** in the connection section
2. **Test all features** without API calls
3. **See sample data** and responses
4. **Verify UI functionality** before connecting real APIs

## Next Steps

### Advanced Features

1. **Custom Company Knowledge**: Add more detailed value props and case studies
2. **Team Collaboration**: Share insights with your sales team
3. **Process Integration**: Incorporate into your sales workflow
4. **Performance Tracking**: Monitor deal outcomes and AI accuracy

### Integration Options

1. **HubSpot Workflows**: Automate based on AI insights
2. **Email Integration**: Connect with your email provider
3. **CRM Extensions**: Add to other CRM platforms
4. **Analytics Tools**: Export data for further analysis

### Customization

1. **Branding**: Customize colors and logos
2. **Templates**: Create custom email and objection templates
3. **Workflows**: Adapt to your specific sales process
4. **Metrics**: Focus on your key performance indicators

## Support & Resources

### Documentation
- **Architecture Guide**: [docs/ARCHITECTURE.md](ARCHITECTURE.md)
- **API Reference**: [docs/API.md](API.md)
- **Deployment Guide**: [docs/DEPLOYMENT.md](DEPLOYMENT.md)

### Community
- **GitHub Issues**: Report bugs and request features
- **Discussions**: Share tips and best practices
- **Contributions**: Help improve the project

### Success Tips

1. **Start Small**: Begin with one deal and expand
2. **Train Your Team**: Show them how to use AI insights
3. **Iterate**: Refine company knowledge based on results
4. **Measure**: Track the impact on your sales performance
5. **Share**: Collaborate with your team on insights

---

**Ready to transform your sales process? Start with Deal Doctor today! 🚀**
