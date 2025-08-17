# 🔌 API Integration Guide

## Overview

Deal Doctor integrates with multiple APIs to provide comprehensive sales pipeline diagnostics and real-time assistance. This guide covers all API integrations, authentication methods, and usage patterns.

## API Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   HubSpot API   │    │   OpenAI API    │    │  Web Speech API │
│                 │    │                 │    │                 │
│ • CRM Data      │    │ • AI Analysis   │    │ • Transcription │
│ • Task Creation │    │ • Content Gen   │    │ • Recognition   │
│ • Company Info  │    │ • Suggestions   │    │ • Real-time     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## HubSpot API Integration

### Authentication
```javascript
// Private App Access Token format
const hubspotToken = 'pat-na1-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';

// Headers for all requests
const headers = {
  'Authorization': `Bearer ${hubspotToken}`,
  'Content-Type': 'application/json'
};
```

### Required Permissions
- `crm.objects.deals.read` - Read deal information
- `crm.objects.tasks.write` - Create tasks
- `crm.objects.contacts.read` - Read contact information
- `crm.objects.companies.read` - Read company information

### Core Endpoints

#### 1. Account Verification
```javascript
async function getHubSpotAccountInfo(token) {
  const url = `https://api.hubapi.com/oauth/v1/access-tokens/${token}`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  if (!response.ok) {
    throw new Error(`Failed to get account info: ${response.status}`);
  }
  
  return await response.json();
}

// Response includes:
// {
//   "hub_id": 123456,
//   "hub_domain": "company.hubapi.com",
//   "scopes": ["crm.objects.deals.read", "crm.objects.tasks.write"],
//   "user": "user@company.com"
// }
```

#### 2. Company Details
```javascript
async function getHubSpotAccountDetails(token) {
  const url = 'https://api.hubapi.com/integrations/v1/me';
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return await response.json();
}

// Response includes:
// {
//   "portalId": 123456,
//   "portalName": "Acme Corporation",
//   "portalDomain": "acme.hubapi.com",
//   "accountType": "PROFESSIONAL"
// }
```

#### 3. Fetch Deals
```javascript
async function fetchDeals(token, limit = 50) {
  const url = 'https://api.hubapi.com/crm/v3/objects/deals';
  const params = new URLSearchParams({
    properties: 'dealname,amount,dealstage,closedate,hs_deal_stage_probability,hs_owner_id',
    limit: limit.toString(),
    filter: 'hs_deal_stage_probability<0.8' // At-risk deals
  });
  
  const response = await fetch(`${url}?${params}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return await response.json();
}
```

#### 4. Create Tasks
```javascript
async function createTask(token, taskData, dealId) {
  const url = 'https://api.hubapi.com/crm/v3/objects/tasks';
  
  const payload = {
    properties: {
      hs_task_subject: taskData.subject,
      hs_task_body: taskData.body,
      hs_task_priority: taskData.priority || 'HIGH',
      hs_task_status: 'NOT_STARTED'
    },
    associations: [{
      to: { id: dealId },
      types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 3 }]
    }]
  };
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  
  return await response.json();
}
```

#### 5. Update Deal
```javascript
async function updateDeal(token, dealId, updates) {
  const url = `https://api.hubapi.com/crm/v3/objects/deals/${dealId}`;
  
  const payload = {
    properties: updates
  };
  
  const response = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  
  return await response.json();
}
```

#### 6. Get Deal Notes
```javascript
async function getDealNotes(token, dealId) {
  const url = `https://api.hubapi.com/crm/v3/objects/deals/${dealId}/associations/notes`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return await response.json();
}
```

## OpenAI API Integration

### Authentication
```javascript
// API Key format
const openaiToken = 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';

// Headers for all requests
const headers = {
  'Authorization': `Bearer ${openaiToken}`,
  'Content-Type': 'application/json'
};
```

### Model Configuration
```javascript
const openAIConfig = {
  model: 'gpt-4o-mini',  // Optimal performance/cost balance
  temperature: 0.4,      // Balanced creativity and consistency
  max_tokens: 300,       // Concise responses
  top_p: 1,
  frequency_penalty: 0,
  presence_penalty: 0
};
```

### Core Endpoints

#### 1. Deal Analysis
```javascript
async function analyzeDeal(deal, companyInfo) {
  const url = 'https://api.openai.com/v1/chat/completions';
  
  const prompt = `
    Analyze this sales deal and provide insights:
    
    Deal: ${deal.name}
    Amount: $${deal.amount}
    Stage: ${deal.stage}
    Days in Stage: ${deal.daysInStage}
    Last Activity: ${deal.lastActivity}
    Company: ${deal.company}
    
    Company Context: ${companyInfo}
    
    Provide:
    1. Risk assessment (high/medium/low)
    2. Key risk factors
    3. Engagement score (0-100)
    4. Win probability (0-100)
    5. Estimated days to close
    6. 3 specific action recommendations with priorities
  `;
  
  const payload = {
    ...openAIConfig,
    messages: [
      { role: 'system', content: 'You are a senior sales consultant with expertise in deal analysis and risk assessment.' },
      { role: 'user', content: prompt }
    ]
  };
  
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
}
```

#### 2. Real-time Call Suggestions
```javascript
async function generateCallSuggestions(transcript, deal, companyInfo) {
  const url = 'https://api.openai.com/v1/chat/completions';
  
  const prompt = `
    Context:
    Deal: ${deal.name} (${deal.stage} stage, $${deal.amount})
    Company Info: ${companyInfo}
    
    Live Call Transcript:
    ${transcript}
    
    Task: Suggest the next 1-2 sentences to say on the call to advance the deal.
    Keep under 40 words. Be specific and actionable. Offer one question and one value statement if possible.
  `;
  
  const payload = {
    ...openAIConfig,
    messages: [
      { role: 'system', content: 'You are a senior sales coach providing real-time call guidance.' },
      { role: 'user', content: prompt }
    ]
  };
  
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
}
```

#### 3. Objection Rebuttals
```javascript
async function generateRebuttals(objection, deal, companyInfo) {
  const url = 'https://api.openai.com/v1/chat/completions';
  
  const prompt = `
    Company Information: ${companyInfo}
    Deal: ${deal.name} in ${deal.stage} stage
    
    Prospect Objection: "${objection}"
    
    Generate three concise rebuttals:
    1) Value reframe - Show ROI or value
    2) Low-risk step - Offer a small commitment
    3) Social proof or ROI - Use data or examples
    
    Keep each under 40 words. Be persuasive but honest.
  `;
  
  const payload = {
    ...openAIConfig,
    messages: [
      { role: 'system', content: 'You are an expert sales trainer specializing in objection handling.' },
      { role: 'user', content: prompt }
    ]
  };
  
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
}
```

#### 4. Email Generation
```javascript
async function generateEmail(style, recipient, sender, deal, companyInfo, transcript) {
  const url = 'https://api.openai.com/v1/chat/completions';
  
  const styleGuide = {
    concise: 'Brief and direct with clear next steps',
    consultative: 'Focused on understanding and solving problems',
    roi: 'Emphasizing return on investment and business value',
    technical: 'Detailed technical benefits and implementation'
  };
  
  const prompt = `
    Compose a ${style} follow-up email to progress the deal.
    
    Deal: ${deal.name} at ${deal.company}, ${deal.stage} stage, $${deal.amount}
    Company Info: ${companyInfo}
    Call Context: ${transcript || 'N/A'}
    
    Style: ${styleGuide[style]}
    
    Include:
    - Subject line
    - Crisp body with 2 concrete outcomes
    - Short pilot proposal
    - Single call-to-action for 20-minute alignment
    
    Keep under 140 words. Make it personal and actionable.
  `;
  
  const payload = {
    ...openAIConfig,
    messages: [
      { role: 'system', content: 'You are a senior sales professional writing effective follow-up emails.' },
      { role: 'user', content: prompt }
    ]
  };
  
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
}
```

## Web Speech API Integration

### Browser Support
```javascript
// Check for browser support
if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
  console.error('Speech recognition not supported');
  return;
}

// Initialize speech recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
```

### Configuration
```javascript
// Basic configuration
recognition.lang = 'en-US';
recognition.interimResults = true;
recognition.continuous = true;
recognition.maxAlternatives = 1;

// Optional settings
recognition.serviceURI = ''; // Custom speech service
recognition.grammars = null; // Speech grammar list
```

### Event Handlers
```javascript
// Results handling
recognition.onresult = (event) => {
  let interim = '';
  let final = '';
  
  for (let i = event.resultIndex; i < event.results.length; i++) {
    const transcript = event.results[i][0].transcript;
    
    if (event.results[i].isFinal) {
      final += transcript + ' ';
    } else {
      interim += transcript;
    }
  }
  
  // Update UI with results
  updateTranscript(final, interim);
};

// Error handling
recognition.onerror = (event) => {
  switch (event.error) {
    case 'not-allowed':
      showError('Microphone access denied');
      break;
    case 'network':
      showError('Network error during transcription');
      break;
    case 'no-speech':
      showError('No speech detected');
      break;
    case 'audio-capture':
      showError('Audio capture error');
      break;
    default:
      showError(`Transcription error: ${event.error}`);
  }
};

// Status handling
recognition.onstart = () => {
  updateStatus('Listening...');
};

recognition.onend = () => {
  updateStatus('Stopped');
};

recognition.onspeechstart = () => {
  updateStatus('Speech detected');
};

recognition.onspeechend = () => {
  updateStatus('Speech ended');
};
```

### Usage Example
```javascript
class SpeechTranscription {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.transcriptBuffer = '';
    this.init();
  }
  
  init() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      throw new Error('Speech recognition not supported');
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = new SpeechRecognition();
    
    this.setupEventHandlers();
  }
  
  setupEventHandlers() {
    this.recognition.onresult = (event) => {
      let interim = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        
        if (event.results[i].isFinal) {
          this.transcriptBuffer += ' ' + transcript;
        } else {
          interim += transcript;
        }
      }
      
      this.updateUI(this.transcriptBuffer + ' ' + interim);
    };
    
    this.recognition.onerror = (event) => {
      this.handleError(event.error);
    };
    
    this.recognition.onend = () => {
      this.isListening = false;
      this.updateStatus('Stopped');
    };
  }
  
  start() {
    if (this.isListening) return;
    
    try {
      this.recognition.start();
      this.isListening = true;
      this.updateStatus('Listening...');
    } catch (error) {
      this.handleError('start_failed');
    }
  }
  
  stop() {
    if (!this.isListening) return;
    
    this.recognition.stop();
    this.isListening = false;
  }
  
  updateUI(text) {
    // Update transcript display
    const transcriptElement = document.getElementById('liveTranscript');
    if (transcriptElement) {
      transcriptElement.textContent = text.trim();
    }
  }
  
  updateStatus(status) {
    const statusElement = document.getElementById('sttStatus');
    if (statusElement) {
      statusElement.textContent = status;
    }
  }
  
  handleError(error) {
    console.error('Speech recognition error:', error);
    this.updateStatus('Error');
    this.isListening = false;
  }
  
  getTranscript() {
    return this.transcriptBuffer.trim();
  }
  
  clearTranscript() {
    this.transcriptBuffer = '';
    this.updateUI('');
  }
}
```

## Error Handling

### API Error Handling
```javascript
class APIErrorHandler {
  static async handleResponse(response) {
    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage;
      
      switch (response.status) {
        case 401:
          errorMessage = 'Authentication failed. Please check your API keys.';
          break;
        case 403:
          errorMessage = 'Access denied. Please check your permissions.';
          break;
        case 429:
          errorMessage = 'Rate limit exceeded. Please try again later.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = `API Error: ${response.status} - ${errorText}`;
      }
      
      throw new Error(errorMessage);
    }
    
    return response;
  }
  
  static handleNetworkError(error) {
    console.error('Network error:', error);
    throw new Error('Network connection failed. Please check your internet connection.');
  }
  
  static handleOpenAIError(error) {
    if (error.message.includes('insufficient_quota')) {
      throw new Error('OpenAI API quota exceeded. Please check your account.');
    }
    
    if (error.message.includes('invalid_api_key')) {
      throw new Error('Invalid OpenAI API key. Please check your configuration.');
    }
    
    throw error;
  }
}
```

### Rate Limiting
```javascript
class RateLimiter {
  constructor(maxRequests = 10, timeWindow = 60000) {
    this.maxRequests = maxRequests;
    this.timeWindow = timeWindow;
    this.requests = [];
  }
  
  async throttle() {
    const now = Date.now();
    
    // Remove old requests
    this.requests = this.requests.filter(time => now - time < this.timeWindow);
    
    // Check if we're at the limit
    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0];
      const waitTime = this.timeWindow - (now - oldestRequest);
      
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    
    // Add current request
    this.requests.push(now);
  }
}

// Usage
const rateLimiter = new RateLimiter(10, 60000); // 10 requests per minute

async function makeAPICall() {
  await rateLimiter.throttle();
  // Make API call
}
```

## Token Usage Tracking

### OpenAI Token Tracking
```javascript
class TokenTracker {
  constructor() {
    this.usage = {
      totalTokens: 0,
      promptTokens: 0,
      completionTokens: 0,
      requests: 0
    };
  }
  
  trackUsage(response) {
    if (response.usage) {
      this.usage.totalTokens += response.usage.total_tokens;
      this.usage.promptTokens += response.usage.prompt_tokens;
      this.usage.completionTokens += response.usage.completion_tokens;
      this.usage.requests++;
    }
  }
  
  getUsage() {
    return {
      ...this.usage,
      estimatedCost: this.calculateCost()
    };
  }
  
  calculateCost() {
    // GPT-4o-mini pricing (approximate)
    const costPer1kTokens = 0.00015;
    return (this.usage.totalTokens / 1000) * costPer1kTokens;
  }
  
  reset() {
    this.usage = {
      totalTokens: 0,
      promptTokens: 0,
      completionTokens: 0,
      requests: 0
    };
  }
}
```

## API Integration Patterns

### Combined Deal Analysis
```javascript
async function performDealAnalysis(deal, companyInfo) {
  try {
    // 1. Get deal details from HubSpot
    const dealDetails = await fetchDealDetails(hubspotToken, deal.id);
    
    // 2. Analyze with OpenAI
    const analysis = await analyzeDeal(dealDetails, companyInfo);
    
    // 3. Create tasks in HubSpot
    const tasks = await createAnalysisTasks(hubspotToken, deal.id, analysis);
    
    return {
      deal: dealDetails,
      analysis,
      tasks
    };
  } catch (error) {
    console.error('Deal analysis failed:', error);
    throw error;
  }
}
```

### Real-time Call Assistance
```javascript
async function provideCallAssistance(transcript, deal, companyInfo) {
  try {
    // 1. Generate suggestions
    const suggestions = await generateCallSuggestions(transcript, deal, companyInfo);
    
    // 2. Check for objections
    const objections = detectObjections(transcript);
    
    // 3. Generate rebuttals if needed
    let rebuttals = null;
    if (objections.length > 0) {
      rebuttals = await generateRebuttals(objections[0], deal, companyInfo);
    }
    
    return {
      suggestions,
      objections,
      rebuttals
    };
  } catch (error) {
    console.error('Call assistance failed:', error);
    throw error;
  }
}
```

## Security Best Practices

### API Key Management
```javascript
class SecureAPIKeyManager {
  constructor() {
    this.keys = {
      hubspot: null,
      openai: null
    };
  }
  
  setKey(type, key) {
    // Validate key format
    if (type === 'hubspot' && !key.startsWith('pat-')) {
      throw new Error('Invalid HubSpot token format');
    }
    
    if (type === 'openai' && !key.startsWith('sk-')) {
      throw new Error('Invalid OpenAI API key format');
    }
    
    this.keys[type] = key;
  }
  
  getKey(type) {
    return this.keys[type];
  }
  
  clearKeys() {
    this.keys = {
      hubspot: null,
      openai: null
    };
  }
  
  // Keys are never persisted to localStorage
  // They exist only in memory during the session
}
```

### Input Validation
```javascript
class InputValidator {
  static validateDealData(deal) {
    const required = ['id', 'name', 'amount', 'stage'];
    
    for (const field of required) {
      if (!deal[field]) {
        throw new Error(`Missing required field: ${field}`);
      }
    }
    
    if (typeof deal.amount !== 'number' || deal.amount < 0) {
      throw new Error('Invalid deal amount');
    }
    
    return true;
  }
  
  static sanitizeText(text) {
    return text
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>/g, '')
      .trim();
  }
}
```

## Testing API Integrations

### Mock Responses
```javascript
const mockResponses = {
  hubspot: {
    deals: {
      results: [
        {
          id: '1',
          properties: {
            dealname: 'Test Deal',
            amount: '50000',
            dealstage: 'proposal',
            closedate: '2024-02-15'
          }
        }
      ]
    },
    account: {
      portalId: 123456,
      portalName: 'Test Company',
      accountType: 'PROFESSIONAL'
    }
  },
  openai: {
    choices: [{
      message: {
        content: 'This is a mock AI response for testing purposes.'
      }
    }]
  }
};
```

### Testing Checklist
- [ ] HubSpot authentication and company verification
- [ ] Deal fetching and data parsing
- [ ] Task creation and association
- [ ] OpenAI API key validation
- [ ] AI response generation and parsing
- [ ] Speech recognition initialization
- [ ] Real-time transcription accuracy
- [ ] Error handling for all API failures
- [ ] Rate limiting and quota management
- [ ] Input validation and sanitization

This comprehensive API integration guide covers all the external services used by Deal Doctor, providing developers with the knowledge needed to understand, extend, and maintain the application's API integrations.
