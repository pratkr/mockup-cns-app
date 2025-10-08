// Pathology-specific data and functionality
const pathologyData = {
    'amyloid-tau': {
        name: 'Amyloid & Tau Pathologies',
        description: 'Amyloid beta plaques and neurofibrillary tangles are hallmark pathological features of Alzheimer\'s disease. This category includes biomarkers related to amyloid beta production, aggregation, and tau protein hyperphosphorylation, which together drive neurodegeneration in AD and related tauopathies.',
        icon: 'fa-brain',
        biomarkerCount: 15,
        keyPathways: ['Amyloid cascade', 'Tau hyperphosphorylation', 'Neurofibrillary tangle formation'],
        clinicalRelevance: 'Core diagnostic biomarkers for Alzheimer\'s disease',
        researchFocus: 'Therapeutic targets for disease-modifying treatments',
        biomarkers: [
            {
                name: 'pTau-217',
                gene: 'MAPT',
                significance: 'Highest AD diagnostic accuracy',
                clinicalUtility: 'Early detection and staging'
            },
            {
                name: 'pTau-181',
                gene: 'MAPT',
                significance: 'FDA-approved biomarker',
                clinicalUtility: 'Established clinical use'
            },
            {
                name: 'Aβeta40',
                gene: 'APP',
                significance: 'Amyloid pathway indicator',
                clinicalUtility: 'Ratio with Aβ42 important'
            },
            {
                name: 'Aβeta42',
                gene: 'APP',
                significance: 'Primary amyloid species',
                clinicalUtility: 'Core AD biomarker'
            }
        ],
        pathways: [
            {
                name: 'Amyloid Cascade Hypothesis',
                description: 'The sequence of events from amyloid beta accumulation to neurodegeneration',
                biomarkers: ['Aβeta40', 'Aβeta42', 'APP'],
                significance: 'Foundational theory for AD pathogenesis'
            },
            {
                name: 'Tau Hyperphosphorylation',
                description: 'Abnormal phosphorylation of tau protein leading to neurofibrillary tangles',
                biomarkers: ['pTau-217', 'pTau-181', 'totalTau'],
                significance: 'Direct marker of neurodegeneration'
            }
        ],
        clinicalApplications: [
            {
                title: 'Early Diagnosis',
                description: 'Detection of AD pathology before clinical symptoms appear',
                applications: ['Preclinical AD identification', 'Risk stratification', 'Clinical trial enrollment'],
                evidence: 'Validated in multiple cohorts'
            },
            {
                title: 'Disease Monitoring',
                description: 'Tracking disease progression and treatment response',
                applications: ['Therapeutic monitoring', 'Prognosis assessment', 'Care planning'],
                evidence: 'Longitudinal studies confirm utility'
            }
        ],
        publications: [
            {
                title: 'Plasma p-tau217 for early detection of Alzheimer\'s disease',
                authors: 'Palmqvist S, Janelidze S, et al.',
                journal: 'Nature Medicine, 2020',
                abstract: 'This study demonstrates that plasma p-tau217 can detect Alzheimer\'s disease pathology with high accuracy...',
                citations: 450,
                impact: 'High',
                year: 2020
            }
        ]
    },
    'synuclein-synaptic': {
        name: 'Synuclein & Synaptic',
        description: 'α-synuclein aggregation is central to Parkinson\'s disease and related synucleinopathies. This category encompasses biomarkers of synaptic dysfunction, α-synuclein pathology, and synaptic protein alterations that characterize movement disorders and dementia with Lewy bodies.',
        icon: 'fa-project-diagram',
        biomarkerCount: 18,
        keyPathways: ['α-synuclein aggregation', 'Synaptic vesicle cycling', 'Neurotransmitter metabolism'],
        clinicalRelevance: 'Parkinson\'s disease and synucleinopathy biomarkers',
        researchFocus: 'Early detection and neuroprotection strategies',
        biomarkers: [
            {
                name: 'SNCB (β-Syn)',
                gene: 'SNCB',
                significance: 'Protective against α-synuclein',
                clinicalUtility: 'PD risk assessment'
            },
            {
                name: 'SNCA (α-Syn)',
                gene: 'SNCA',
                significance: 'Primary PD pathology',
                clinicalUtility: 'Disease progression marker'
            },
            {
                name: 'PARK7',
                gene: 'PARK7',
                significance: 'Oxidative stress protection',
                clinicalUtility: 'Neuroprotection indicator'
            }
        ],
        pathways: [
            {
                name: 'α-Synuclein Aggregation',
                description: 'Pathological aggregation of α-synuclein into Lewy bodies and neurites',
                biomarkers: ['SNCA', 'SNCB', 'PARK7'],
                significance: 'Core pathological mechanism in PD'
            }
        ]
    },
    'vascular-metabolism': {
        name: 'Vascular & Metabolism',
        description: 'Vascular dysfunction and metabolic alterations contribute significantly to neurodegeneration. This category includes biomarkers of cerebrovascular health, angiogenesis, lipid metabolism, and metabolic dysfunction that impact brain health and cognitive function.',
        icon: 'fa-heart-pulse',
        biomarkerCount: 12,
        keyPathways: ['VEGF signaling', 'Lipid metabolism', 'Cerebrovascular regulation'],
        clinicalRelevance: 'Vascular contributions to cognitive impairment',
        researchFocus: 'Metabolic and vascular therapeutic targets'
    },
    'neurodegeneration': {
        name: 'Neurodegeneration',
        description: 'General neurodegeneration biomarkers reflect ongoing neuronal damage and death across various neurodegenerative diseases. This category includes markers of axonal injury, astrogliosis, and neuronal loss that are shared across multiple conditions.',
        icon: 'fa-microscope',
        biomarkerCount: 24,
        keyPathways: ['Axonal degeneration', 'Astrocyte activation', 'Neuronal cell death'],
        clinicalRelevance: 'General neurodegeneration and disease severity',
        researchFocus: 'Neuroprotection and regenerative strategies'
    },
    'inflammation': {
        name: 'Inflammation',
        description: 'Neuroinflammation is a key component of neurodegenerative diseases, involving microglial activation, cytokine release, and immune system dysregulation. This category encompasses pro- and anti-inflammatory markers that modulate disease progression.',
        icon: 'fa-fire',
        biomarkerCount: 52,
        keyPathways: ['Microglial activation', 'Cytokine signaling', 'Complement cascade'],
        clinicalRelevance: 'Immune system involvement in neurodegeneration',
        researchFocus: 'Anti-inflammatory and immunomodulatory therapies'
    }
};

// Initialize pathology page
document.addEventListener('DOMContentLoaded', function() {
    // Get pathology from URL parameter or default to amyloid-tau
    const urlParams = new URLSearchParams(window.location.search);
    const pathologyParam = urlParams.get('pathology') || 'amyloid-tau';
    
    initializePathologyPage(pathologyParam);
    setupPathologyEventListeners();
});

function initializePathologyPage(pathology) {
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.pathology === pathology) {
            btn.classList.add('active');
        }
    });
    
    // Update breadcrumb
    document.getElementById('currentPathology').textContent = pathologyData[pathology].name;
    
    // Populate pathology overview
    populatePathologyOverview(pathology);
    
    // Populate pathway grid
    populatePathwayGrid(pathology);
    
    // Populate clinical context
    populateClinicalContext(pathology);
    
    // Populate publications
    populatePublications(pathology);
    
    // Initialize network visualization placeholder
    initializeNetworkVisualization(pathology);
    
    // Initialize interaction matrix placeholder
    initializeInteractionMatrix(pathology);
}

function populatePathologyOverview(pathology) {
    const data = pathologyData[pathology];
    const overviewElement = document.getElementById('pathologyOverview');
    
    let biomarkersHtml = '';
    if (data.biomarkers) {
        biomarkersHtml = data.biomarkers.map(biomarker => `
            <div class="pathology-biomarker-card" onclick="showBiomarkerDetailByName('${biomarker.name}')">
                <div class="biomarker-name">${biomarker.name}</div>
                <div class="biomarker-gene">Gene: ${biomarker.gene}</div>
                <div class="biomarker-significance">${biomarker.significance}</div>
            </div>
        `).join('');
    }
    
    overviewElement.innerHTML = `
        <div class="pathology-header-content">
            <div class="pathology-description">
                <h1>${data.name}</h1>
                <p>${data.description}</p>
                <div class="pathology-key-info">
                    <strong>Key Pathways:</strong> ${data.keyPathways.join(', ')}<br>
                    <strong>Clinical Relevance:</strong> ${data.clinicalRelevance}<br>
                    <strong>Research Focus:</strong> ${data.researchFocus}
                </div>
            </div>
            <div class="pathology-stats">
                <div class="stat-row">
                    <span class="stat-label">Biomarkers</span>
                    <span class="stat-value">${data.biomarkerCount}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Key Pathways</span>
                    <span class="stat-value">${data.keyPathways.length}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Clinical Applications</span>
                    <span class="stat-value">${data.clinicalApplications ? data.clinicalApplications.length : 'Multiple'}</span>
                </div>
            </div>
        </div>
        ${biomarkersHtml ? `
        <div class="pathology-biomarkers">
            ${biomarkersHtml}
        </div>
        ` : ''}
    `;
}

function populatePathwayGrid(pathology) {
    const data = pathologyData[pathology];
    const pathwayGrid = document.getElementById('pathwayGrid');
    
    if (!data.pathways) {
        pathwayGrid.innerHTML = `
            <div class="pathway-card">
                <div class="pathway-name">Pathway Analysis Coming Soon</div>
                <div class="pathway-description">Detailed pathway analysis for ${data.name} will be available in the full application.</div>
                <div class="pathway-significance">In Development</div>
            </div>
        `;
        return;
    }
    
    const pathwaysHtml = data.pathways.map(pathway => `
        <div class="pathway-card">
            <div class="pathway-name">${pathway.name}</div>
            <div class="pathway-description">${pathway.description}</div>
            <div class="pathway-biomarkers">
                ${pathway.biomarkers.map(biomarker => 
                    `<span class="pathway-biomarker-tag" onclick="showBiomarkerDetailByName('${biomarker}')">${biomarker}</span>`
                ).join('')}
            </div>
            <div class="pathway-significance">${pathway.significance}</div>
        </div>
    `).join('');
    
    pathwayGrid.innerHTML = pathwaysHtml;
}

function populateClinicalContext(pathology) {
    const data = pathologyData[pathology];
    const contextGrid = document.getElementById('clinicalContextGrid');
    
    if (!data.clinicalApplications) {
        contextGrid.innerHTML = `
            <div class="context-card">
                <div class="context-title">Clinical Applications</div>
                <div class="context-description">Clinical context and applications for ${data.name} biomarkers are being compiled and will be available in the full application.</div>
                <div class="context-evidence">In Development</div>
            </div>
        `;
        return;
    }
    
    const applicationsHtml = data.clinicalApplications.map(app => `
        <div class="context-card">
            <div class="context-title">${app.title}</div>
            <div class="context-description">${app.description}</div>
            <div class="context-applications">
                <h4>Applications:</h4>
                <ul class="application-list">
                    ${app.applications.map(application => `<li>${application}</li>`).join('')}
                </ul>
            </div>
            <div class="context-evidence">${app.evidence}</div>
        </div>
    `).join('');
    
    contextGrid.innerHTML = applicationsHtml;
}

function populatePublications(pathology) {
    const data = pathologyData[pathology];
    const publicationsGrid = document.getElementById('publicationsGrid');
    
    if (!data.publications) {
        publicationsGrid.innerHTML = `
            <div class="publication-card">
                <div class="publication-title">Key Publications Database</div>
                <div class="publication-authors">Research Team</div>
                <div class="publication-journal">Coming Soon</div>
                <div class="publication-abstract">A comprehensive database of key publications related to ${data.name} biomarkers is being compiled and will be available in the full application.</div>
                <div class="publication-metrics">
                    <div class="metric-item">
                        <div class="metric-value">TBD</div>
                        <div class="metric-label">Publications</div>
                    </div>
                </div>
            </div>
        `;
        return;
    }
    
    const publicationsHtml = data.publications.map(pub => `
        <div class="publication-card">
            <div class="publication-title">${pub.title}</div>
            <div class="publication-authors">${pub.authors}</div>
            <div class="publication-journal">${pub.journal}</div>
            <div class="publication-abstract">${pub.abstract}</div>
            <div class="publication-metrics">
                <div class="metric-item">
                    <div class="metric-value">${pub.citations}</div>
                    <div class="metric-label">Citations</div>
                </div>
                <div class="metric-item">
                    <div class="metric-value">${pub.impact}</div>
                    <div class="metric-label">Impact</div>
                </div>
                <div class="metric-item">
                    <div class="metric-value">${pub.year}</div>
                    <div class="metric-label">Year</div>
                </div>
            </div>
        </div>
    `).join('');
    
    publicationsGrid.innerHTML = publicationsHtml;
}

function initializeNetworkVisualization(pathology) {
    const networkElement = document.getElementById('diseaseNetwork');
    // In a real application, this would initialize an interactive network visualization
    // For the mockup, we'll keep the placeholder with pathology-specific text
    const data = pathologyData[pathology];
    
    networkElement.querySelector('.network-placeholder p').textContent = 
        `Interactive ${data.name.toLowerCase()} biomarker-disease network`;
}

function initializeInteractionMatrix(pathology) {
    const matrixElement = document.getElementById('interactionMatrix');
    const data = pathologyData[pathology];
    
    matrixElement.innerHTML = `
        <div>
            <i class="fas fa-th" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
            <p>Biomarker Interaction Matrix</p>
            <p>Showing relationships between ${data.biomarkerCount} biomarkers</p>
            <small>Interactive matrix visualization coming soon</small>
        </div>
    `;
}

function setupPathologyEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const pathology = this.dataset.pathology;
            
            // Update URL without page reload
            const url = new URL(window.location);
            url.searchParams.set('pathology', pathology);
            window.history.pushState({}, '', url);
            
            // Update page content
            initializePathologyPage(pathology);
        });
    });
    
    // Relationship type filter
    const relationshipSelect = document.getElementById('relationshipType');
    relationshipSelect.addEventListener('change', function() {
        // In a real application, this would filter the interaction matrix
        console.log('Filtering relationships by:', this.value);
    });
    
    // Handle browser back/forward navigation
    window.addEventListener('popstate', function() {
        const urlParams = new URLSearchParams(window.location.search);
        const pathology = urlParams.get('pathology') || 'amyloid-tau';
        initializePathologyPage(pathology);
    });
}

// Make functions available globally for onclick handlers
window.showBiomarkerDetailByName = showBiomarkerDetailByName;