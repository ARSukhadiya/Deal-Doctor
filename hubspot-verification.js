/**
 * HubSpot Company Verification Module
 * For Deal Doctor Application
 * 
 * This module helps identify and verify which company's data
 * is being accessed through HubSpot APIs.
 */

class HubSpotVerification {
    constructor() {
        this.accountInfo = null;
        this.isValidated = false;
    }

    /**
     * Get HubSpot account information from token
     */
    async getAccountInfo(token) {
        try {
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
        } catch (error) {
            console.error('Error getting account info:', error);
            throw error;
        }
    }

    /**
     * Get detailed account information
     */
    async getAccountDetails(token) {
        try {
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
        } catch (error) {
            console.error('Error getting account details:', error);
            throw error;
        }
    }

    /**
     * Validate HubSpot token and get company information
     */
    async validateToken(token) {
        try {
            console.log('🔍 Validating HubSpot token...');
            
            // Get account info
            const accountInfo = await this.getAccountInfo(token);
            console.log('Account Info:', accountInfo);
            
            // Get detailed account info
            const accountDetails = await this.getAccountDetails(token);
            console.log('Account Details:', accountDetails);
            
            // Combine information
            const validation = {
                isValid: true,
                hubId: accountInfo.hub_id,
                domain: accountInfo.hub_domain,
                accountName: accountDetails.portalName || accountDetails.accountName,
                accountType: accountDetails.accountType,
                subscriptionType: accountDetails.subscriptionType,
                timeZone: accountDetails.timeZone,
                currency: accountDetails.currency,
                scopes: accountInfo.scopes || []
            };
            
            this.accountInfo = validation;
            this.isValidated = true;
            
            console.log('✅ Token validation successful:', validation);
            return validation;
            
        } catch (error) {
            console.error('❌ Token validation failed:', error);
            return {
                isValid: false,
                error: error.message
            };
        }
    }

    /**
     * Verify company data by sampling deals
     */
    async verifyCompanyData(token, limit = 5) {
        try {
            const url = 'https://api.hubapi.com/crm/v3/objects/deals';
            const params = new URLSearchParams({
                properties: 'dealname,amount,hs_deal_stage_probability',
                limit: limit.toString()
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
            
            // Extract company names from deal names
            const companyNames = deals.results.map(deal => {
                const dealName = deal.properties.dealname || '';
                // Extract company name from deal name (common pattern: "Company Name - Deal Description")
                const companyMatch = dealName.match(/^([^-]+)/);
                return companyMatch ? companyMatch[1].trim() : 'Unknown';
            });
            
            return {
                dealCount: deals.results.length,
                companies: [...new Set(companyNames)], // Remove duplicates
                sampleDeals: deals.results
            };
            
        } catch (error) {
            console.error('Error verifying company data:', error);
            throw error;
        }
    }

    /**
     * Display company information in the UI
     */
    displayCompanyInfo() {
        if (!this.accountInfo || !this.isValidated) {
            console.warn('No account info available to display');
            return;
        }

        // Create company info display
        const companyInfoHTML = `
            <div class="company-info" style="
                background: rgba(255, 255, 255, 0.95);
                padding: 20px;
                border-radius: 10px;
                margin-bottom: 20px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                border-left: 4px solid #667eea;
            ">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                    <span style="font-size: 24px;">🏢</span>
                    <h3 style="margin: 0; color: #1a1a2e; font-size: 18px;">
                        ${this.accountInfo.accountName}
                    </h3>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 12px; color: #666;">
                    <div><strong>Hub ID:</strong> ${this.accountInfo.hubId}</div>
                    <div><strong>Domain:</strong> ${this.accountInfo.domain}</div>
                    <div><strong>Type:</strong> ${this.accountInfo.accountType}</div>
                    <div><strong>Subscription:</strong> ${this.accountInfo.subscriptionType}</div>
                </div>
                <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #eee; font-size: 12px; color: #28a745;">
                    ✅ Connected to HubSpot Account
                </div>
            </div>
        `;

        // Find the dashboard and insert company info at the top
        const dashboard = document.getElementById('dashboard');
        if (dashboard) {
            // Remove existing company info if present
            const existingInfo = dashboard.querySelector('.company-info');
            if (existingInfo) {
                existingInfo.remove();
            }
            
            // Insert new company info at the top
            dashboard.insertAdjacentHTML('afterbegin', companyInfoHTML);
        }
    }

    /**
     * Update connection status with company information
     */
    updateConnectionStatus() {
        if (!this.accountInfo || !this.isValidated) {
            return;
        }

        const statusElement = document.getElementById('connectionStatus');
        if (statusElement) {
            statusElement.className = 'status connected';
            statusElement.innerHTML = `
                <div style="font-weight: 600; color: #28a745;">
                    ✅ Connected to: ${this.accountInfo.accountName}
                </div>
                <div style="font-size: 12px; color: #666; margin-top: 2px;">
                    Hub ID: ${this.accountInfo.hubId} | ${this.accountInfo.accountType}
                </div>
            `;
        }
    }

    /**
     * Complete verification process
     */
    async completeVerification(token) {
        try {
            // Validate token
            const validation = await this.validateToken(token);
            
            if (!validation.isValid) {
                throw new Error(validation.error);
            }

            // Verify company data
            const dataVerification = await this.verifyCompanyData(token);
            console.log('Data verification:', dataVerification);

            // Update UI
            this.displayCompanyInfo();
            this.updateConnectionStatus();

            // Store in global scope for other functions
            window.hubspotAccountInfo = this.accountInfo;
            window.hubspotVerification = this;

            return {
                success: true,
                accountInfo: this.accountInfo,
                dataVerification: dataVerification
            };

        } catch (error) {
            console.error('Verification failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Get current account information
     */
    getCurrentAccountInfo() {
        return this.accountInfo;
    }

    /**
     * Check if token is validated
     */
    isTokenValidated() {
        return this.isValidated;
    }
}

// Create global instance
window.hubSpotVerification = new HubSpotVerification();

// Enhanced connectToHubSpot function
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
        // Use the verification module
        const verification = await window.hubSpotVerification.completeVerification(hubspotToken);
        
        if (!verification.success) {
            throw new Error(verification.error);
        }

        // Show dashboard
        document.getElementById('dashboard').style.display = 'grid';
        
        // Load deals
        loadDeals();
        
        // Reset button
        btn.innerHTML = 'Connected ✓';
        btn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
        
        // Show success message
        console.log('🎉 Successfully connected to:', verification.accountInfo.accountName);
        
    } catch (error) {
        console.error('Connection failed:', error);
        alert(`Connection failed: ${error.message}`);
        
        // Reset button
        btn.innerHTML = 'Connect to HubSpot';
        btn.disabled = false;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HubSpotVerification;
}
