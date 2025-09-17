// FORGE Audit Report Generator - Complete Fixed JavaScript File

// API Gateway base URL
const API_BASE_URL = 'https://g112v3b9c4.execute-api.us-east-1.amazonaws.com/prod';

let findingCounter = 0;
let currentFieldId = '';
let currentFieldName = '';

function openAIModal(fieldId, fieldName) {
    currentFieldId = fieldId;
    currentFieldName = fieldName;
    
    // Get current content of the field
    const field = document.querySelector(`[name="${fieldId}"]`) || document.getElementById(fieldId);
    const currentContent = field ? field.value : '';
    
    // Display current content in left panel
    const currentContentDiv = document.getElementById('currentContent');
    if (currentContent.trim()) {
        currentContentDiv.textContent = currentContent;
        currentContentDiv.classList.remove('empty');
    } else {
        currentContentDiv.textContent = `No content entered for ${fieldName}`;
        currentContentDiv.classList.add('empty');
    }
    
    // Set default prompt based on field type
    let defaultPrompt = '';
    if (currentContent) {
        defaultPrompt = `Improve and enhance the following ${fieldName.toLowerCase()}: "${currentContent}"`;
    } else {
        defaultPrompt = `Help me write a ${fieldName.toLowerCase()} for an audit report`;
    }
    
    document.getElementById('aiPromptText').value = defaultPrompt;
    
    // Reset enhancement section
    document.getElementById('enhancedContent').classList.remove('show');
    document.getElementById('enhancementPlaceholder').style.display = 'block';
    document.querySelector('.ai-apply-btn').style.display = 'none';
    
    document.getElementById('aiModal').style.display = 'block';
}

function closeAIModal() {
    document.getElementById('aiModal').style.display = 'none';
    currentFieldId = '';
    currentFieldName = '';
}

function enhanceWithAI() {
    const prompt = document.getElementById('aiPromptText').value;
    if (!prompt.trim()) {
        alert('Please enter a prompt for AI enhancement');
        return;
    }
    
    // Show loading state
    const enhanceBtn = document.querySelector('.ai-enhance-btn');
    const originalText = enhanceBtn.textContent;
    enhanceBtn.textContent = 'Enhancing...';
    enhanceBtn.disabled = true;
    
    // Simulate AI enhancement (replace with actual AI API call)
    setTimeout(() => {
        const enhancedText = `Enhanced content based on: "${prompt}"\n\nThis is a placeholder for AI-enhanced content. In a real implementation, this would call an AI service to generate improved content based on your prompt.`;
        
        document.getElementById('enhancedContent').innerHTML = `<p>${enhancedText}</p>`;
        document.getElementById('enhancedContent').classList.add('show');
        document.getElementById('enhancementPlaceholder').style.display = 'none';
        document.querySelector('.ai-apply-btn').style.display = 'inline-block';
        
        // Reset button
        enhanceBtn.textContent = originalText;
        enhanceBtn.disabled = false;
    }, 2000);
}

function applyEnhancement() {
    if (!currentFieldId) return;
    
    const enhancedContent = document.getElementById('enhancedContent').textContent;
    const field = document.querySelector(`[name="${currentFieldId}"]`) || document.getElementById(currentFieldId);
    
    if (field) {
        field.value = enhancedContent;
        field.style.backgroundColor = '#e8f5e8';
        setTimeout(() => {
            field.style.backgroundColor = '';
        }, 2000);
    }
    
    closeAIModal();
}

// ===== PREVIEW REPORT FUNCTION - FIXED VERSION (Matches Original Format) =====
function previewReport() {
    try {
        console.log("Starting preview report function");
        
        // Get form data
        const auditName = document.getElementById('auditName').value || 'FORGE Audit Report';
        const executiveSummary = document.getElementById('executiveSummary').value || 'No executive summary provided.';
        const background = document.getElementById('background').value || 'No background provided.';
        const scopeIncluded = document.getElementById('scopeIncluded').value || 'No included scope specified.';
        const scopeExcluded = document.getElementById('scopeExcluded').value || 'No excluded scope specified.';
        const appendix = document.getElementById('appendix').value || 'No appendix provided.';
        
        console.log("Form data retrieved successfully");
        
        // Build preview content to match original Word document format
        let previewHTML = `
            <div style="font-family: 'Calibri', Arial, sans-serif; max-width: 8.5in; margin: 0 auto; padding: 1in; background: white; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
                <!-- Header -->
                <div style="text-align: right; margin-bottom: 20px; font-size: 9pt; color: #666;">
                    FORGE Audit Report
                </div>
                
                <!-- Title -->
                <h1 style="color: #0066CC; text-align: center; margin-bottom: 30px; font-size: 16pt; font-weight: bold;">${auditName}</h1>
                
                <!-- Executive Summary -->
                <h2 style="color: #0099CC; font-size: 12pt; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">EXECUTIVE SUMMARY</h2>
                <p style="margin-bottom: 20px; font-size: 9pt; line-height: 1.4;">${executiveSummary.replace(/\n/g, '<br>')}</p>
                
                <!-- Background -->
                <h2 style="color: #0099CC; font-size: 12pt; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">BACKGROUND</h2>
                <p style="margin-bottom: 20px; font-size: 9pt; line-height: 1.4;">${background.replace(/\n/g, '<br>')}</p>
                
                <!-- Scope -->
                <h2 style="color: #0099CC; font-size: 12pt; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">SCOPE</h2>
                <p style="font-weight: bold; font-size: 9pt; margin-bottom: 6px;">Included in Scope:</p>
                <p style="margin-bottom: 12px; font-size: 9pt; line-height: 1.4;">${scopeIncluded.replace(/\n/g, '<br>')}</p>
                <p style="font-weight: bold; font-size: 9pt; margin-bottom: 6px;">Excluded from Scope:</p>
                <p style="margin-bottom: 20px; font-size: 9pt; line-height: 1.4;">${scopeExcluded.replace(/\n/g, '<br>')}</p>
        `;
        
        // Add findings table (matching original format)
        const findings = document.querySelectorAll('.finding-container');
        if (findings.length > 0) {
            previewHTML += `
                <h2 style="color: #0099CC; font-size: 12pt; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">FINDINGS AND ACTION ITEMS</h2>
                <p style="margin-bottom: 20px; font-size: 9pt; line-height: 1.4;">Findings and action items resulting from the inspection are detailed in the table below. All metrics reported in the findings are based on information related to the XX-month period ended MM/DD/YY, unless otherwise noted. Action items will be tracked in GRC.</p>
                
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px; border: 1px solid #000; font-size: 9pt;">
                    <thead>
                        <tr style="background-color: #DCE6F1;">
                            <th style="border: 1px solid #000; padding: 4px; text-align: center; font-weight: bold; width: 2.23cm;">Finding, Name,<br>Rating, Ref</th>
                            <th style="border: 1px solid #000; padding: 4px; text-align: center; font-weight: bold; width: 9.2cm;">Finding, Recommendation(s) & Business Owner Response</th>
                            <th style="border: 1px solid #000; padding: 4px; text-align: center; font-weight: bold; width: 3.65cm;">Action Item(s)</th>
                            <th style="border: 1px solid #000; padding: 4px; text-align: center; font-weight: bold; width: 1.72cm;">Due Date</th>
                            <th style="border: 1px solid #000; padding: 4px; text-align: center; font-weight: bold; width: 2.09cm;">Owner (L8+)<br>Team</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            findings.forEach((finding, index) => {
                const findingNumber = index + 1;
                const nameInput = finding.querySelector('input[name*="findingName"]');
                const riskSelect = finding.querySelector('select[name*="findingRisk"]');
                const descriptionTextarea = finding.querySelector('textarea[name*="findingDescription"]');
                const recommendationTextarea = finding.querySelector('textarea[name*="findingRecommendation"]');
                
                const name = nameInput ? nameInput.value || `Finding ${findingNumber}` : `Finding ${findingNumber}`;
                const risk = riskSelect ? riskSelect.value || 'Not Set' : 'Not Set';
                const description = descriptionTextarea ? descriptionTextarea.value.replace(/\n/g, '<br>') || 'No description provided' : 'No description provided';
                const recommendation = recommendationTextarea ? recommendationTextarea.value.replace(/\n/g, '<br>') || 'No recommendations provided' : 'No recommendations provided';
                
                // Get action items for this finding
                const actionItems = finding.querySelectorAll('.action-item-container');
                
                if (actionItems.length > 0) {
                    // Process first action item
                    const firstActionItem = actionItems[0];
                    const actionNameInput = firstActionItem.querySelector('input[name*="actionItemName"]');
                    const actionDescInput = firstActionItem.querySelector('textarea[name*="actionItem"]');
                    const actionDueDateInput = firstActionItem.querySelector('input[name*="actionItemDueDate"]');
                    const actionOwnerInput = firstActionItem.querySelector('input[name*="actionOwner"]');
                    const ownerL8Input = firstActionItem.querySelector('input[name*="ownerL8"]');
                    const ownerTeamInput = firstActionItem.querySelector('input[name*="ownerTeam"]');
                    
                    const actionName = actionNameInput ? actionNameInput.value || 'Action Item' : 'Action Item';
                    const actionDescription = actionDescInput ? actionDescInput.value.replace(/\n/g, '<br>') || '' : '';
                    const dueDate = actionDueDateInput ? actionDueDateInput.value || 'MM/DD/YY' : 'MM/DD/YY';
                    const actionOwner = actionOwnerInput ? actionOwnerInput.value || '' : '';
                    const ownerL8 = ownerL8Input ? ownerL8Input.value || '' : '';
                    const ownerTeam = ownerTeamInput ? ownerTeamInput.value || '' : '';
                    
                    // First row with finding details and first action item
                    previewHTML += `
                        <tr>
                            <td style="border: 1px solid #000; padding: 4px; vertical-align: top; text-align: center;">
                                ${findingNumber < 10 ? '0' + findingNumber : findingNumber}<br>
                                ${name}<br><br>
                                <span style="color: ${risk === 'Critical' ? '#d32f2f' : risk === 'High' ? '#f57c00' : risk === 'Medium' ? '#fbc02d' : '#388e3c'}; font-weight: bold;">${risk}</span>
                            </td>
                            <td style="border: 1px solid #000; padding: 4px; vertical-align: top;">
                                <strong>Finding Description:</strong><br>
                                ${description}<br><br>
                                <strong>Recommendations:</strong><br>
                                ${recommendation}<br><br>
                                <strong>Business Owner Response:</strong><br>
                                <strong>Team (Name):</strong> We agree with the finding.
                            </td>
                            <td style="border: 1px solid #000; padding: 4px; vertical-align: top;">
                                <strong>${findingNumber}.1. ${actionName}</strong><br>
                                ${actionDescription}
                            </td>
                            <td style="border: 1px solid #000; padding: 4px; text-align: center; vertical-align: top;">
                                ${dueDate}
                            </td>
                            <td style="border: 1px solid #000; padding: 4px; text-align: center; vertical-align: top;">
                                ${actionOwner}<br>
                                ${ownerL8}<br>
                                ${ownerTeam ? '(' + ownerTeam + ')' : ''}
                            </td>
                        </tr>
                    `;
                    
                    // Additional rows for remaining action items
                    for (let i = 1; i < actionItems.length; i++) {
                        const actionItem = actionItems[i];
                        const actionNameInput = actionItem.querySelector('input[name*="actionItemName"]');
                        const actionDescInput = actionItem.querySelector('textarea[name*="actionItem"]');
                        const actionDueDateInput = actionItem.querySelector('input[name*="actionItemDueDate"]');
                        const actionOwnerInput = actionItem.querySelector('input[name*="actionOwner"]');
                        const ownerL8Input = actionItem.querySelector('input[name*="ownerL8"]');
                        const ownerTeamInput = actionItem.querySelector('input[name*="ownerTeam"]');
                        
                        const actionName = actionNameInput ? actionNameInput.value || 'Action Item' : 'Action Item';
                        const actionDescription = actionDescInput ? actionDescInput.value.replace(/\n/g, '<br>') || '' : '';
                        const dueDate = actionDueDateInput ? actionDueDateInput.value || 'MM/DD/YY' : 'MM/DD/YY';
                        const actionOwner = actionOwnerInput ? actionOwnerInput.value || '' : '';
                        const ownerL8 = ownerL8Input ? ownerL8Input.value || '' : '';
                        const ownerTeam = ownerTeamInput ? ownerTeamInput.value || '' : '';
                        
                        previewHTML += `
                            <tr>
                                <td style="border: 1px solid #000; padding: 4px; vertical-align: top;"></td>
                                <td style="border: 1px solid #000; padding: 4px; vertical-align: top;"></td>
                                <td style="border: 1px solid #000; padding: 4px; vertical-align: top;">
                                    <strong>${findingNumber}.${i + 1}. ${actionName}</strong><br>
                                    ${actionDescription}
                                </td>
                                <td style="border: 1px solid #000; padding: 4px; text-align: center; vertical-align: top;">
                                    ${dueDate}
                                </td>
                                <td style="border: 1px solid #000; padding: 4px; text-align: center; vertical-align: top;">
                                    ${actionOwner}<br>
                                    ${ownerL8}<br>
                                    ${ownerTeam ? '(' + ownerTeam + ')' : ''}
                                </td>
                            </tr>
                        `;
                    }
                } else {
                    // No action items
                    previewHTML += `
                        <tr>
                            <td style="border: 1px solid #000; padding: 4px; vertical-align: top; text-align: center;">
                                ${findingNumber < 10 ? '0' + findingNumber : findingNumber}<br>
                                ${name}<br><br>
                                <span style="color: ${risk === 'Critical' ? '#d32f2f' : risk === 'High' ? '#f57c00' : risk === 'Medium' ? '#fbc02d' : '#388e3c'}; font-weight: bold;">${risk}</span>
                            </td>
                            <td style="border: 1px solid #000; padding: 4px; vertical-align: top;">
                                <strong>Finding Description:</strong><br>
                                ${description}<br><br>
                                <strong>Recommendations:</strong><br>
                                ${recommendation}<br><br>
                                <strong>Business Owner Response:</strong><br>
                                <strong>Team (Name):</strong> We agree with the finding.
                            </td>
                            <td style="border: 1px solid #000; padding: 4px; vertical-align: top;">
                                No action items
                            </td>
                            <td style="border: 1px solid #000; padding: 4px; text-align: center; vertical-align: top;">
                                MM/DD/YY
                            </td>
                            <td style="border: 1px solid #000; padding: 4px; text-align: center; vertical-align: top;">
                                Action Owner<br>
                                L8 name<br>
                                (Team)
                            </td>
                        </tr>
                    `;
                }
            });
            
            previewHTML += `
                    </tbody>
                </table>
            `;
        }
        
        // Add appendix
        previewHTML += `
                <h2 style="color: #0099CC; font-size: 12pt; font-weight: bold; margin-top: 30px; margin-bottom: 12px;">APPENDIX A -- RATING</h2>
                <p style="font-size: 9pt; line-height: 1.4;">${appendix.replace(/\n/g, '<br>')}</p>
            </div>
        `;
        
        console.log("Preview HTML generated");
        
        // Show preview modal
        const previewModal = document.getElementById('previewModal');
        const previewContent = document.getElementById('previewContent');
        
        if (!previewModal) {
            console.error("Preview modal element not found");
            alert("Preview modal element not found. Please check the HTML structure.");
            return;
        }
        
        if (!previewContent) {
            console.error("Preview content element not found");
            alert("Preview content element not found. Please check the HTML structure.");
            return;
        }
        
        previewContent.innerHTML = previewHTML;
        previewModal.style.display = 'block';
        
        console.log("Preview displayed successfully");
    } catch (error) {
        console.error("Error in preview report function:", error);
        alert("Error generating preview: " + error.message);
    }
}

// Fixed close preview modal function
function closePreviewModal() {
    const previewModal = document.getElementById('previewModal');
    if (previewModal) {
        previewModal.style.display = 'none';
    }
}

// ===== EXPORT REPORT FUNCTION - FIXED VERSION =====
function exportReport() {
    try {
        console.log("Starting export report function");
        
        // Show loading message
        alert("Preparing report for export. Please wait...");
        
        // First, save all form data to the server
        saveAllFormData().then(() => {
            console.log("Form data saved successfully");
            
            // Then request the Word document using POST method
            fetch(`${API_BASE_URL}/report/export`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                    'Origin': window.location.origin
                },
                credentials: 'include',
                body: JSON.stringify({}),
                mode: 'cors' // Explicitly set CORS mode
            })
            .then(response => {
                console.log("Export response received:", response.status, response.statusText);
                console.log("Response headers:", response.headers);
                
                if (!response.ok) {
                    return response.text().then(text => {
                        throw new Error(`Server error (${response.status}): ${text || response.statusText}`);
                    });
                }
                
                const contentType = response.headers.get('Content-Type');
                console.log("Content type:", contentType);
                
                if (contentType && contentType.includes('application/json')) {
                    // If we got JSON instead of a binary file, it's probably an error
                    return response.json().then(data => {
                        throw new Error(data.error || 'Unknown error occurred');
                    });
                }
                
                return response.blob();
            })
            .then(blob => {
                console.log("Blob received:", blob.type, blob.size);
                
                // Create a link to download the blob
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                a.download = 'FORGE_Audit_Report.docx';
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                
                // Show success message
                alert('Report exported successfully as Word document!');
            })
            .catch(error => {
                console.error('Error downloading report:', error);
                alert('Failed to export report: ' + error.message);
            });
        }).catch(error => {
            console.error('Error saving form data:', error);
            alert('Failed to save form data: ' + error.message);
        });
    } catch (error) {
        console.error('Error in export report function:', error);
        alert('Error exporting report: ' + error.message);
    }
}

// ===== SAVE ALL FORM DATA FUNCTION =====
function saveAllFormData() {
    return new Promise((resolve, reject) => {
        const sections = [
            { id: 'auditName', name: 'auditName' },
            { id: 'executiveSummary', name: 'executiveSummary' },
            { id: 'background', name: 'background' },
            { id: 'scopeIncluded', name: 'scopeIncluded' },
            { id: 'scopeExcluded', name: 'scopeExcluded' },
            { id: 'appendix', name: 'appendix' }
        ];
        
        const savePromises = sections.map(section => {
            const element = document.getElementById(section.id);
            if (element && element.value.trim()) {
                return saveSection(section.name, element.value);
            }
            return Promise.resolve();
        });
        
        // Save findings data
        const findings = document.querySelectorAll('.finding-container');
        if (findings.length > 0) {
            const findingsData = Array.from(findings).map(finding => {
                const nameInput = finding.querySelector('input[name*="findingName"]');
                const riskSelect = finding.querySelector('select[name*="findingRisk"]');
                const descriptionTextarea = finding.querySelector('textarea[name*="findingDescription"]');
                const recommendationTextarea = finding.querySelector('textarea[name*="findingRecommendation"]');
                
                const actionItems = Array.from(finding.querySelectorAll('.action-item-container')).map(actionItem => {
                    const actionNameInput = actionItem.querySelector('input[name*="actionItemName"]');
                    const actionDescInput = actionItem.querySelector('textarea[name*="actionItem"]');
                    const actionDueDateInput = actionItem.querySelector('input[name*="actionItemDueDate"]');
                    const actionOwnerInput = actionItem.querySelector('input[name*="actionOwner"]');
                    const ownerL8Input = actionItem.querySelector('input[name*="ownerL8"]');
                    const ownerTeamInput = actionItem.querySelector('input[name*="ownerTeam"]');
                    
                    return {
                        actionItemName: actionNameInput ? actionNameInput.value : '',
                        actionItemDescription: actionDescInput ? actionDescInput.value : '',
                        dueDate: actionDueDateInput ? actionDueDateInput.value : '',
                        actionOwner: actionOwnerInput ? actionOwnerInput.value : '',
                        ownerL8: ownerL8Input ? ownerL8Input.value : '',
                        ownerTeam: ownerTeamInput ? ownerTeamInput.value : ''
                    };
                });
                
                return {
                    shortName: nameInput ? nameInput.value : '',
                    rating: riskSelect ? riskSelect.value : '',
                    description: descriptionTextarea ? descriptionTextarea.value : '',
                    recommendation: recommendationTextarea ? recommendationTextarea.value : '',
                    actionItems: actionItems
                };
            });
            
            savePromises.push(saveSection('findings', JSON.stringify(findingsData)));
        }
        
        Promise.all(savePromises)
            .then(() => {
                console.log('All form data saved successfully');
                resolve();
            })
            .catch(error => {
                console.error('Error saving form data:', error);
                reject(error);
            });
    });
}

// ===== SAVE SECTION FUNCTION =====
function saveSection(section, content) {
    return fetch(`${API_BASE_URL}/report`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Origin': window.location.origin
        },
        credentials: 'include',
        body: JSON.stringify({
            section: section,
            content: content
        }),
        mode: 'cors'
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log(`Section ${section} saved successfully:`, data);
        return data;
    })
    .catch(error => {
        console.error(`Error saving section ${section}:`, error);
        throw error;
    });
}

// ===== CLEAR FORM FUNCTION =====
function clearForm() {
    if (confirm('Are you sure you want to clear all form data? This action cannot be undone.')) {
        // Clear all text inputs and textareas
        const inputs = document.querySelectorAll('input[type="text"], input[type="date"], textarea, select');
        inputs.forEach(input => {
            input.value = '';
        });
        
        // Remove all findings
        const findings = document.querySelectorAll('.finding-container');
        findings.forEach(finding => {
            finding.remove();
        });
        
        // Reset finding counter
        findingCounter = 0;
        
        alert('Form cleared successfully!');
    }
}

// ===== ADD FINDING FUNCTION =====
function addFinding() {
    findingCounter++;
    const findingNumber = findingCounter;
    
    const findingsContainer = document.getElementById('findingsContainer');
    
    const findingHTML = `
        <div class="finding-container" data-finding-number="${findingNumber}">
            <div class="finding-header">
                <h3>Finding ${findingNumber}</h3>
                <button type="button" class="remove-finding-btn" onclick="removeFinding(this)">Remove</button>
            </div>
            
            <div class="form-group">
                <label for="findingName${findingNumber}">Finding Name:</label>
                <input type="text" id="findingName${findingNumber}" name="findingName${findingNumber}" placeholder="Enter finding name">
            </div>
            
            <div class="form-group">
                <label for="findingRisk${findingNumber}">Risk Rating:</label>
                <select id="findingRisk${findingNumber}" name="findingRisk${findingNumber}">
                    <option value="">Select Risk Rating</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="findingDescription${findingNumber}">Finding Description:</label>
                <textarea id="findingDescription${findingNumber}" name="findingDescription${findingNumber}" rows="4" placeholder="Enter finding description"></textarea>
            </div>
            
            <div class="form-group">
                <label for="findingRecommendation${findingNumber}">Recommendations:</label>
                <textarea id="findingRecommendation${findingNumber}" name="findingRecommendation${findingNumber}" rows="3" placeholder="Enter recommendations"></textarea>
            </div>
            
            <div class="action-items-section">
                <h4>Action Items</h4>
                <div class="action-items-container" id="actionItems${findingNumber}">
                    <!-- Action items will be added here -->
                </div>
                <button type="button" class="add-action-item-btn" onclick="addActionItem(${findingNumber})">+ Add Action Item</button>
            </div>
        </div>
    `;
    
    findingsContainer.insertAdjacentHTML('beforeend', findingHTML);
}

// ===== REMOVE FINDING FUNCTION =====
function removeFinding(button) {
    if (confirm('Are you sure you want to remove this finding?')) {
        const findingContainer = button.closest('.finding-container');
        findingContainer.remove();
        
        // Renumber remaining findings
        renumberFindings();
    }
}

// ===== RENUMBER FINDINGS FUNCTION =====
function renumberFindings() {
    const findings = document.querySelectorAll('.finding-container');
    findings.forEach((finding, index) => {
        const newNumber = index + 1;
        finding.setAttribute('data-finding-number', newNumber);
        
        // Update finding header
        const header = finding.querySelector('.finding-header h3');
        if (header) {
            header.textContent = `Finding ${newNumber}`;
        }
        
        // Update action item container ID
        const actionItemsContainer = finding.querySelector('.action-items-container');
        if (actionItemsContainer) {
            actionItemsContainer.id = `actionItems${newNumber}`;
        }
        
        // Update add action item button
        const addButton = finding.querySelector('.add-action-item-btn');
        if (addButton) {
            addButton.setAttribute('onclick', `addActionItem(${newNumber})`);
        }
        
        // Renumber action items
        const actionItems = finding.querySelectorAll('.action-item-container');
        actionItems.forEach((actionItem, actionIndex) => {
            const actionNumber = actionIndex + 1;
            const actionNameInput = actionItem.querySelector('input[name*="actionItemName"]');
            if (actionNameInput) {
                actionNameInput.placeholder = `Action Item ${actionNumber}`;
            }
        });
    });
    
    // Update finding counter
    findingCounter = findings.length;
}

// ===== ADD ACTION ITEM FUNCTION =====
function addActionItem(findingNumber) {
    const actionItemsContainer = document.getElementById(`actionItems${findingNumber}`);
    const actionItemNumber = actionItemsContainer.children.length + 1;
    
    const actionItemHTML = `
        <div class="action-item-container">
            <div class="action-item-header">
                <h5>Action Item ${actionItemNumber}</h5>
                <button type="button" class="remove-action-item-btn" onclick="removeActionItem(this)">Remove</button>
            </div>
            
            <div class="form-group">
                <label for="actionItemName${findingNumber}_${actionItemNumber}">Action Item Name:</label>
                <input type="text" id="actionItemName${findingNumber}_${actionItemNumber}" name="actionItemName${findingNumber}_${actionItemNumber}" placeholder="Enter action item name">
            </div>
            
            <div class="form-group">
                <label for="actionItemDescription${findingNumber}_${actionItemNumber}">Action Item Description:</label>
                <textarea id="actionItemDescription${findingNumber}_${actionItemNumber}" name="actionItemDescription${findingNumber}_${actionItemNumber}" rows="3" placeholder="Enter action item description"></textarea>
            </div>
            
            <div class="form-group">
                <label for="actionItemDueDate${findingNumber}_${actionItemNumber}">Due Date:</label>
                <input type="date" id="actionItemDueDate${findingNumber}_${actionItemNumber}" name="actionItemDueDate${findingNumber}_${actionItemNumber}">
            </div>
            
            <div class="owner-fields">
                <div class="form-group">
                    <label for="actionOwner${findingNumber}_${actionItemNumber}">Action Owner:</label>
                    <input type="text" id="actionOwner${findingNumber}_${actionItemNumber}" name="actionOwner${findingNumber}_${actionItemNumber}" placeholder="Enter action owner name">
                </div>
                
                <div class="form-group">
                    <label for="ownerL8${findingNumber}_${actionItemNumber}">L8 Name:</label>
                    <input type="text" id="ownerL8${findingNumber}_${actionItemNumber}" name="ownerL8${findingNumber}_${actionItemNumber}" placeholder="Enter L8 name">
                </div>
                
                <div class="form-group">
                    <label for="ownerTeam${findingNumber}_${actionItemNumber}">Team:</label>
                    <input type="text" id="ownerTeam${findingNumber}_${actionItemNumber}" name="ownerTeam${findingNumber}_${actionItemNumber}" placeholder="Enter team name">
                </div>
            </div>
        </div>
    `;
    
    actionItemsContainer.insertAdjacentHTML('beforeend', actionItemHTML);
}

// ===== REMOVE ACTION ITEM FUNCTION =====
function removeActionItem(button) {
    if (confirm('Are you sure you want to remove this action item?')) {
        const actionItemContainer = button.closest('.action-item-container');
        actionItemContainer.remove();
        
        // Renumber action items in this finding
        const findingContainer = actionItemContainer.closest('.finding-container');
        const actionItems = findingContainer.querySelectorAll('.action-item-container');
        actionItems.forEach((actionItem, index) => {
            const newNumber = index + 1;
            const header = actionItem.querySelector('.action-item-header h5');
            if (header) {
                header.textContent = `Action Item ${newNumber}`;
            }
        });
    }
}

// ===== SAVE SECTION FUNCTION (for individual sections) =====
function saveSectionData(sectionId) {
    const element = document.getElementById(sectionId);
    if (!element || !element.value.trim()) {
        alert('Please enter some content before saving.');
        return;
    }
    
    const sectionName = element.getAttribute('name') || sectionId;
    
    saveSection(sectionName, element.value)
        .then(() => {
            // Show success feedback
            element.style.backgroundColor = '#e8f5e8';
            setTimeout(() => {
                element.style.backgroundColor = '';
            }, 2000);
            
            // Show save button feedback
            const saveBtn = document.querySelector(`[onclick="saveSectionData('${sectionId}')"]`);
            if (saveBtn) {
                const originalText = saveBtn.textContent;
                saveBtn.textContent = 'Saved!';
                saveBtn.style.backgroundColor = '#4caf50';
                setTimeout(() => {
                    saveBtn.textContent = originalText;
                    saveBtn.style.backgroundColor = '';
                }, 2000);
            }
        })
        .catch(error => {
            console.error('Error saving section:', error);
            alert('Failed to save section. Please try again.');
        });
}

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('FORGE Audit Report Generator loaded successfully');
    
    // Add any initialization code here
    // For example, load saved data if needed
});
