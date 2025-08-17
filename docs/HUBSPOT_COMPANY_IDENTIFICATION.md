# 🔍 HubSpot Company Data Identification Guide

## Overview

When using HubSpot APIs, it's crucial to know which company's data you're accessing. This guide explains how to identify and verify the company account associated with your API credentials.

## 🔑 Authentication & Account Identification

### 1. **Private App Access Token**
Your HubSpot Private App Access Token is tied to a specific HubSpot account:

```javascript
// Your token format: pat-na1-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
// This token is scoped to ONE specific HubSpot account
const hubspotToken = 'pat-na1-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';
```

### 2. **Account Information Endpoint**
Use the `/oauth/v1/access-tokens/{token}` endpoint to get account details:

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
    
    const accountInfo = await response.json();
    return accountInfo;
}

// Usage
const accountInfo = await getHubSpotAccountInfo(hubspotToken);
console.log('Account Info:', accountInfo);
```

**Response Example:**
```json
{
    "token": "pat-na1-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "user": "user@company.com",
    "hub_domain": "company.hubapi.com",
    "scopes": ["crm.objects.deals.read", "crm.objects.tasks.write"],
    "token_type": "access",
    "user_id": 123456,
    "hub_id": 987654,
    "app_id": 54321,
    "expires_in": 0,
    "token_type": "access"
}
```

### 3. **Hub ID Identification**
The `hub_id` in the response is your unique HubSpot account identifier:

```javascript
// Extract Hub ID from account info
const hubId = accountInfo.hub_id;
console.log(`Connected to HubSpot Account ID: ${hubId}`);

// You can also get this from the hub_domain
const hubDomain = accountInfo.hub_domain; // e.g., "company.hubapi.com"
const companyName = hubDomain.split('.')[0]; // "company"
```

## 🏢 Company Information Retrieval

### 1. **Get Account Details**
Use the `/integrations/v1/me` endpoint for detailed account information:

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
    
    if (!response.ok) {
        throw new Error(`Failed to get account details: ${response.status}`);
    }
    
    return await response.json();
}

// Usage
const accountDetails = await getHubSpotAccountDetails(hubspotToken);
console.log('Account Details:', accountDetails);
```

**Response Example:**
```json
{
    "portalId": 987654,
    "portalName": "Acme Corporation",
    "portalDomain": "acme.hubapi.com",
    "timeZone": "America/New_York",
    "currency": "USD",
    "accountType": "PROFESSIONAL",
    "subscriptionType": "PROFESSIONAL",
    "subscriptionLevel": "PROFESSIONAL",
    "subscriptionStatus": "ACTIVE",
    "accountId": "987654",
    "accountName": "Acme Corporation",
    "accountType": "PROFESSIONAL"
}
```

### 2. **Get Portal Information**
Use the `/crm/v3/extensions/calling/settings` endpoint for portal details:

```javascript
async function getPortalInfo(token) {
    const url = 'https://api.hubapi.com/crm/v3/extensions/calling/settings';
    
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
    
    if (!response.ok) {
        throw new Error(`Failed to get portal info: ${response.status}`);
    }
    
    return await response.json();
}
```

## 🔍 Data Verification Methods

### 1. **Test with Sample Data**
Fetch a small sample of deals to verify the company:

```javascript
async function verifyCompanyData(token) {
    const url = 'https://api.hubapi.com/crm/v3/objects/deals';
    const params = new URLSearchParams({
        properties: 'dealname,amount,company',
        limit: '1'
    });
    
    const response = await fetch(`${url}?${params}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
    
    if (!response.ok) {
        throw new Error(`Failed to fetch deals: ${response.status}`);
    }
    
    const deals = await response.json();
    return deals;
}

// Usage
const sampleDeals = await verifyCompanyData(hubspotToken);
console.log('Sample deals from company:', sampleDeals);
```

### 2. **Check Company Names in Deals**
Look at deal names and associated companies:

```javascript
async function getCompanyNamesFromDeals(token) {
    const url = 'https://api.hubapi.com/crm/v3/objects/deals';
    const params = new URLSearchParams({
        properties: 'dealname,amount,hs_deal_stage_probability',
        limit: '10'
    });
    
    const response = await fetch(`${url}?${params}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
    
    const deals = await response.json();
    
    // Extract company names from deal names
    const companyNames = deals.results.map(deal => {
        const dealName = deal.properties.dealname;
        // Extract company name from deal name (common pattern: "Company Name - Deal Description")
        const companyMatch = dealName.match(/^([^-]+)/);
        return companyMatch ? companyMatch[1].trim() : 'Unknown';
    });
    
    return [...new Set(companyNames)]; // Remove duplicates
}

// Usage
const companies = await getCompanyNamesFromDeals(hubspotToken);
console.log('Companies in deals:', companies);
```

## 🛡️ Security & Verification Best Practices

### 1. **Token Validation**
Always validate your token before using it:

```javascript
async function validateHubSpotToken(token) {
    try {
        const accountInfo = await getHubSpotAccountInfo(token);
        const accountDetails = await getHubSpotAccountDetails(token);
        
        return {
            isValid: true,
            accountName: accountDetails.portalName,
            hubId: accountInfo.hub_id,
            domain: accountInfo.hub_domain,
            accountType: accountDetails.accountType
        };
    } catch (error) {
        return {
            isValid: false,
            error: error.message
        };
    }
}

// Usage
const validation = await validateHubSpotToken(hubspotToken);
if (validation.isValid) {
    console.log(`✅ Connected to: ${validation.accountName}`);
    console.log(`🔗 Hub ID: ${validation.hubId}`);
    console.log(`🌐 Domain: ${validation.domain}`);
} else {
    console.log(`❌ Invalid token: ${validation.error}`);
}
```

### 2. **Environment Verification**
Create a verification function for your Deal Doctor app:

```javascript
async function verifyHubSpotConnection() {
    const token = document.getElementById('apiKey').value;
    
    if (!token) {
        alert('Please enter your HubSpot API token');
        return false;
    }
    
    try {
        const validation = await validateHubSpotToken(token);
        
        if (validation.isValid) {
            // Update UI to show connected company
            document.getElementById('connectionStatus').textContent = 
                `Connected to: ${validation.accountName}`;
            document.getElementById('connectionStatus').className = 'status connected';
            
            // Store account info for later use
            window.hubspotAccountInfo = validation;
            
            return true;
        } else {
            alert(`Invalid HubSpot token: ${validation.error}`);
            return false;
        }
    } catch (error) {
        alert(`Connection failed: ${error.message}`);
        return false;
    }
}
```

## 📊 Implementation in Deal Doctor

### 1. **Add Company Verification to Your App**
Update your `connectToHubSpot()` function:

```javascript
async function connectToHubSpot() {
    const hubspotToken = document.getElementById('apiKey').value;
    const openaiToken = document.getElementById('openaiKey').value;
    
    if (!hubspotToken || !openaiToken) {
        alert('Please enter both HubSpot and OpenAI API keys');
        return;
    }

    // Show loading state
    const btn = event.target;
    btn.innerHTML = '<span class="loading"></span> Connecting...';
    btn.disabled = true;

    try {
        // Verify HubSpot connection and get company info
        const validation = await validateHubSpotToken(hubspotToken);
        
        if (!validation.isValid) {
            throw new Error(`Invalid HubSpot token: ${validation.error}`);
        }

        // Update connection status with company name
        const status = document.getElementById('connectionStatus');
        status.className = 'status connected';
        status.innerHTML = `
            <div>✅ Connected to: ${validation.accountName}</div>
            <div style="font-size: 12px; color: #666;">Hub ID: ${validation.hubId}</div>
        `;
        
        // Store account info globally
        window.hubspotAccountInfo = validation;
        
        // Show dashboard
        document.getElementById('dashboard').style.display = 'grid';
        
        // Load deals
        loadDeals();
        
        // Reset button
        btn.innerHTML = 'Connected ✓';
        btn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
        
    } catch (error) {
        console.error('Connection failed:', error);
        alert(`Connection failed: ${error.message}`);
        
        // Reset button
        btn.innerHTML = 'Connect to HubSpot';
        btn.disabled = false;
    }
}
```

### 2. **Display Company Information**
Add company info to your dashboard:

```javascript
function displayCompanyInfo() {
    const accountInfo = window.hubspotAccountInfo;
    if (!accountInfo) return;
    
    const companyInfoDiv = document.createElement('div');
    companyInfoDiv.className = 'company-info';
    companyInfoDiv.innerHTML = `
        <div class="company-header">
            <h3>🏢 ${accountInfo.accountName}</h3>
            <div class="company-details">
                <span>Hub ID: ${accountInfo.hubId}</span>
                <span>Domain: ${accountInfo.domain}</span>
            </div>
        </div>
    `;
    
    // Insert at the top of dashboard
    const dashboard = document.getElementById('dashboard');
    dashboard.insertBefore(companyInfoDiv, dashboard.firstChild);
}
```

## 🎯 Summary

### **How to Know Which Company's Data You're Fetching:**

1. **Token Scope**: Your Private App Access Token is tied to one specific HubSpot account
2. **Account Info API**: Use `/oauth/v1/access-tokens/{token}` to get account details
3. **Portal Details**: Use `/integrations/v1/me` for company name and details
4. **Data Verification**: Sample deals to see company names in the data
5. **Visual Confirmation**: Display company info in your app interface

### **Key Identifiers:**
- **Hub ID**: Unique numeric identifier for the account
- **Portal Name**: Company name (e.g., "Acme Corporation")
- **Hub Domain**: Subdomain (e.g., "acme.hubapi.com")
- **Account Type**: Subscription level (e.g., "PROFESSIONAL")

### **Security Benefits:**
- ✅ Verify token validity before use
- ✅ Confirm you're accessing the correct company data
- ✅ Display company info to users for transparency
- ✅ Prevent accidental data access across accounts

This ensures you're always working with the correct company's data and provides transparency to users about which HubSpot account they're connected to.
