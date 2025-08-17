# 🤝 Deal Doctor - Contributing Guide

## Welcome Contributors! 🎉

Thank you for your interest in contributing to Deal Doctor! This guide will help you get started with development, understand our coding standards, and contribute effectively to the project.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Contribution Workflow](#contribution-workflow)
- [Code Review Process](#code-review-process)
- [Release Process](#release-process)

## Getting Started

### Prerequisites

Before you begin contributing, ensure you have the following installed:

- **Node.js** 16+ (for development tools)
- **Python** 3.7+ (for local server)
- **Git** (for version control)
- **Modern Web Browser** (Chrome, Firefox, Safari, Edge)
- **Code Editor** (VS Code recommended)

### Required Accounts

- **GitHub Account** - for repository access
- **HubSpot Developer Account** - for API testing
- **OpenAI Account** - for AI functionality testing

## Development Setup

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Then clone your fork
git clone https://github.com/YOUR_USERNAME/Deal-Doctor.git
cd Deal-Doctor

# Add upstream remote
git remote add upstream https://github.com/original-owner/Deal-Doctor.git
```

### 2. Install Dependencies

```bash
# Install development dependencies
npm install

# Or if using yarn
yarn install
```

### 3. Environment Configuration

```bash
# Create environment file
cp .env.example .env

# Edit .env with your API keys
HUBSPOT_API_KEY=your_hubspot_api_key
OPENAI_API_KEY=your_openai_api_key
```

### 4. Start Development Server

```bash
# Start local development server
npm run dev

# Or using Python
python -m http.server 8000

# Access application
open http://localhost:8000/main.html
```

## Project Structure

```
Deal-Doctor/
├── main.html              # Main application file
├── README.md              # Project documentation
├── docs/                  # Documentation directory
│   ├── ARCHITECTURE.md    # Technical architecture
│   ├── API.md            # API integration guide
│   ├── DEPLOYMENT.md     # Deployment instructions
│   └── CONTRIBUTING.md   # This file
├── assets/               # Static assets
│   ├── css/             # Stylesheets
│   ├── js/              # JavaScript modules
│   └── images/          # Images and icons
├── tests/               # Test files
├── .github/             # GitHub configuration
└── package.json         # Node.js dependencies
```

## Coding Standards

### JavaScript Standards

#### Code Style
```javascript
// Use ES6+ features
const deal = {
  id: '123',
  name: 'Enterprise Deal',
  amount: 150000
};

// Use arrow functions
const fetchDeals = async () => {
  try {
    const response = await fetch('/api/deals');
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch deals:', error);
    throw error;
  }
};

// Use template literals
const message = `Deal ${deal.name} has ${deal.amount} value`;

// Use destructuring
const { id, name, amount } = deal;
```

#### Naming Conventions
```javascript
// Variables and functions: camelCase
const dealAmount = 150000;
const fetchDealData = () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.hubapi.com';
const MAX_RETRY_ATTEMPTS = 3;

// Classes: PascalCase
class DealAnalyzer {
  constructor() {}
}

// Files: kebab-case
// deal-analyzer.js
// api-client.js
```

#### Error Handling
```javascript
// Always use try-catch for async operations
const safeApiCall = async (apiFunction) => {
  try {
    return await apiFunction();
  } catch (error) {
    console.error('API call failed:', error);
    throw new Error(`Operation failed: ${error.message}`);
  }
};

// Use meaningful error messages
if (!dealId) {
  throw new Error('Deal ID is required for analysis');
}
```

### CSS Standards

#### Naming Convention
```css
/* Use BEM methodology */
.deal-card { }
.deal-card__header { }
.deal-card__title { }
.deal-card--selected { }
.deal-card--high-risk { }

/* Use kebab-case for class names */
.risk-indicator { }
.engagement-score { }
.action-button { }
```

#### Organization
```css
/* Group related styles */
/* Layout */
.container { }
.header { }
.dashboard { }

/* Components */
.deal-card { }
.risk-indicator { }
.action-button { }

/* Utilities */
.text-center { }
.mt-20 { }
.hidden { }
```

#### Responsive Design
```css
/* Mobile-first approach */
.deal-card {
  padding: 15px;
  margin-bottom: 10px;
}

@media (min-width: 768px) {
  .deal-card {
    padding: 20px;
    margin-bottom: 15px;
  }
}

@media (min-width: 1024px) {
  .deal-card {
    padding: 25px;
    margin-bottom: 20px;
  }
}
```

### HTML Standards

#### Semantic HTML
```html
<!-- Use semantic elements -->
<header class="header">
  <nav class="navigation">
    <h1 class="logo">Deal Doctor</h1>
  </nav>
</header>

<main class="main-content">
  <section class="deals-list">
    <h2>At-Risk Deals</h2>
    <article class="deal-card">
      <h3 class="deal-title">Enterprise Deal</h3>
    </article>
  </section>
</main>

<footer class="footer">
  <p>&copy; 2024 Deal Doctor</p>
</footer>
```

#### Accessibility
```html
<!-- Include proper ARIA labels -->
<button aria-label="Connect to HubSpot" class="btn">
  Connect
</button>

<input 
  type="text" 
  id="dealName" 
  aria-describedby="dealNameHelp"
  placeholder="Enter deal name"
>

<div id="dealNameHelp" class="help-text">
  Enter the name of the deal you want to analyze
</div>

<!-- Use proper heading hierarchy -->
<h1>Deal Doctor</h1>
<h2>Deal Analysis</h2>
<h3>Risk Assessment</h3>
```

## Testing Guidelines

### Manual Testing Checklist

#### Functionality Testing
- [ ] **API Connection** - HubSpot and OpenAI APIs connect successfully
- [ ] **Deal Loading** - Deals load and display correctly
- [ ] **Deal Selection** - Clicking deals shows diagnostic panel
- [ ] **AI Analysis** - AI generates insights and recommendations
- [ ] **Task Creation** - Tasks are created in HubSpot successfully
- [ ] **Error Handling** - Errors are handled gracefully

#### UI/UX Testing
- [ ] **Responsive Design** - Works on mobile, tablet, and desktop
- [ ] **Cross-browser** - Works in Chrome, Firefox, Safari, Edge
- [ ] **Accessibility** - Screen readers can navigate the interface
- [ ] **Performance** - Page loads quickly and smoothly
- [ ] **Animations** - Animations work correctly

#### Security Testing
- [ ] **API Key Security** - Keys are not exposed in client-side code
- [ ] **Input Validation** - User inputs are properly validated
- [ ] **XSS Prevention** - No cross-site scripting vulnerabilities
- [ ] **CSRF Protection** - Cross-site request forgery protection

### Automated Testing (Future)

#### Unit Tests
```javascript
// tests/unit/deal-analyzer.test.js
import { DealAnalyzer } from '../src/deal-analyzer.js';

describe('DealAnalyzer', () => {
  let analyzer;

  beforeEach(() => {
    analyzer = new DealAnalyzer();
  });

  test('should calculate risk score correctly', () => {
    const deal = {
      daysInStage: 15,
      engagementScore: 45,
      amount: 100000
    };

    const riskScore = analyzer.calculateRiskScore(deal);
    expect(riskScore).toBeGreaterThan(0);
    expect(riskScore).toBeLessThanOrEqual(100);
  });

  test('should generate recommendations', async () => {
    const deal = { /* deal data */ };
    const recommendations = await analyzer.generateRecommendations(deal);
    
    expect(recommendations).toBeInstanceOf(Array);
    expect(recommendations.length).toBeGreaterThan(0);
  });
});
```

#### Integration Tests
```javascript
// tests/integration/api.test.js
import { HubSpotAPI } from '../src/api/hubspot.js';

describe('HubSpot API Integration', () => {
  test('should fetch deals successfully', async () => {
    const api = new HubSpotAPI(process.env.HUBSPOT_API_KEY);
    const deals = await api.fetchDeals();
    
    expect(deals).toBeInstanceOf(Array);
    expect(deals.length).toBeGreaterThan(0);
  });

  test('should create task successfully', async () => {
    const api = new HubSpotAPI(process.env.HUBSPOT_API_KEY);
    const taskData = {
      subject: 'Test Task',
      body: 'Test task body',
      dealId: '123'
    };
    
    const task = await api.createTask(taskData);
    expect(task.id).toBeDefined();
  });
});
```

#### E2E Tests
```javascript
// tests/e2e/deal-analysis.test.js
import { test, expect } from '@playwright/test';

test('complete deal analysis workflow', async ({ page }) => {
  // Navigate to application
  await page.goto('http://localhost:8000/main.html');
  
  // Enter API keys
  await page.fill('#apiKey', process.env.HUBSPOT_API_KEY);
  await page.fill('#openaiKey', process.env.OPENAI_API_KEY);
  
  // Connect to HubSpot
  await page.click('button:has-text("Connect to HubSpot")');
  await expect(page.locator('.status.connected')).toBeVisible();
  
  // Select a deal
  await page.click('.deal-card:first-child');
  await expect(page.locator('.diagnostic-content.active')).toBeVisible();
  
  // Verify AI analysis
  await expect(page.locator('.alert-box')).toBeVisible();
  await expect(page.locator('.metric-grid')).toBeVisible();
});
```

## Contribution Workflow

### 1. Issue Creation

Before starting work, create or find an issue:

```markdown
## Issue Title
Brief description of the problem or feature

## Description
Detailed explanation of what needs to be done

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Technical Details
Any technical considerations or constraints

## Labels
- bug/enhancement/documentation
- priority: high/medium/low
```

### 2. Branch Creation

```bash
# Create feature branch
git checkout -b feature/issue-number-description

# Example
git checkout -b feature/123-add-deal-filtering
```

### 3. Development

```bash
# Make your changes
# Follow coding standards
# Write tests if applicable

# Commit frequently with clear messages
git add .
git commit -m "feat: add deal filtering functionality

- Add filter by risk level
- Add filter by deal amount
- Add filter by stage
- Update UI to show active filters

Closes #123"
```

### 4. Testing

```bash
# Run tests
npm test

# Manual testing
# Follow the testing checklist above

# Cross-browser testing
# Test in Chrome, Firefox, Safari, Edge
```

### 5. Pull Request

Create a pull request with the following template:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Manual testing completed
- [ ] Automated tests added/updated
- [ ] Cross-browser testing completed

## Screenshots
Add screenshots if UI changes were made

## Checklist
- [ ] Code follows project standards
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No console errors
- [ ] Performance impact considered

## Related Issues
Closes #123
```

## Code Review Process

### Review Checklist

#### Code Quality
- [ ] **Readability** - Code is easy to understand
- [ ] **Maintainability** - Code is well-structured
- [ ] **Performance** - No performance regressions
- [ ] **Security** - No security vulnerabilities

#### Functionality
- [ ] **Requirements** - Meets acceptance criteria
- [ ] **Edge Cases** - Handles edge cases properly
- [ ] **Error Handling** - Proper error handling
- [ ] **User Experience** - Good UX

#### Testing
- [ ] **Test Coverage** - Adequate test coverage
- [ ] **Test Quality** - Tests are meaningful
- [ ] **Manual Testing** - Manual testing completed

### Review Comments

When reviewing code, use these comment types:

```markdown
# Suggestion
Consider using `const` instead of `let` here since the value doesn't change.

# Question
Why do we need to fetch all deals when we only display the first 10?

# Request for Change
Please add error handling for the API call.

# Praise
Great use of async/await here!
```

## Release Process

### Version Management

We use [Semantic Versioning](https://semver.org/):

- **MAJOR** - Breaking changes
- **MINOR** - New features (backward compatible)
- **PATCH** - Bug fixes (backward compatible)

### Release Steps

```bash
# 1. Update version
npm version patch  # or minor/major

# 2. Update CHANGELOG.md
# Add release notes

# 3. Create release branch
git checkout -b release/v1.2.0

# 4. Final testing
npm test
# Manual testing

# 5. Merge to main
git checkout main
git merge release/v1.2.0

# 6. Create GitHub release
# Tag: v1.2.0
# Title: Release v1.2.0
# Description: Copy from CHANGELOG.md

# 7. Deploy
# Follow deployment guide
```

## Communication

### Getting Help

- **GitHub Issues** - For bugs and feature requests
- **GitHub Discussions** - For questions and general discussion
- **Pull Requests** - For code reviews and feedback

### Code of Conduct

We are committed to providing a welcoming and inclusive environment. Please:

- Be respectful and considerate
- Use inclusive language
- Be open to constructive feedback
- Help others learn and grow

## Recognition

Contributors will be recognized in:

- **README.md** - Contributors section
- **Release Notes** - For significant contributions
- **GitHub Contributors** - Automatic recognition

---

**Thank you for contributing to Deal Doctor! Your contributions help make sales teams more successful. 🚀**
