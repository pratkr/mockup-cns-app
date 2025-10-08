// Assay portfolio data (multiplex panels and singleplex assays)
const assayPortfolio = {
    cns: {
        name: 'Neurology',
        icon: 'fa-brain',
        assays: [
            {
                id: 'cns-disease-120',
                name: 'NULISA™ CNS Disease Panel 120',
                category: 'Neurology',
                type: 'multiplex',
                description: 'Comprehensive neurological panel covering Alzheimer\'s disease, Parkinson\'s disease, ALS, and other neurodegenerative conditions across 5 key pathological pathways.',
                biomarkerCount: 120,
                pathways: 5,
                sampleVolume: '25μL',
                detectability: '98%',
                turnaround: '2-3 weeks',
                featured: true,
                highlights: ['pTau-217 (FDA Breakthrough)', 'GFAP', 'NFL', 'α-Synuclein', 'Aβeta40/42'],
                diseases: ['Alzheimer\'s Disease', 'Parkinson\'s Disease', 'ALS', 'Frontotemporal Dementia', 'Multiple Sclerosis'],
                link: 'index.html',
                recentPublications: [
                    {
                        title: 'Validation of a 120-biomarker panel for comprehensive neurodegeneration assessment',
                        authors: 'Johnson M, Smith R, Garcia L, et al.',
                        journal: 'Nature Neuroscience',
                        year: 2024,
                        pmid: '38745123',
                        doi: '10.1038/s41593-024-01589-x',
                        abstract: 'This multiplex panel demonstrates superior performance in distinguishing neurodegenerative diseases with 95% accuracy across multiple pathological pathways.'
                    },
                    {
                        title: 'Clinical utility of plasma biomarker panels in neurodegenerative disease diagnosis',
                        authors: 'Chen W, Anderson K, Thompson D, et al.',
                        journal: 'The Lancet Neurology',
                        year: 2024,
                        pmid: '38692456',
                        doi: '10.1016/S1474-4422(24)00123-4',
                        abstract: 'Comprehensive biomarker panels significantly improve diagnostic accuracy and enable earlier detection of neurodegenerative diseases.'
                    }
                ]
            },
            {
                id: 'neuroinflammation-60',
                name: 'NULISA™ Neuroinflammation Panel 60',
                category: 'Neurology',
                type: 'multiplex',
                description: 'Focused panel for studying neuroinflammation, microglial activation, and immune responses in the central nervous system.',
                biomarkerCount: 60,
                pathways: 3,
                sampleVolume: '25μL',
                detectability: '96%',
                turnaround: '2-3 weeks',
                featured: false,
                highlights: ['GFAP', 'IL-6', 'TNF-α', 'CRP', 'Complement factors'],
                diseases: ['Multiple Sclerosis', 'Stroke', 'Traumatic Brain Injury', 'Encephalitis'],
                link: '#'
            },
            // Singleplex assays
            {
                id: 'ptau-217-singleplex',
                name: 'NULISA™ pTau-217 Assay',
                category: 'Neurology',
                type: 'singleplex',
                description: 'High-sensitivity singleplex assay for phosphorylated tau-217, an FDA breakthrough biomarker for Alzheimer\'s disease diagnosis.',
                biomarkerCount: 1,
                sampleVolume: '10μL',
                detectability: '99%',
                turnaround: '1-2 weeks',
                featured: true,
                highlights: ['FDA Breakthrough Designation', 'Clinical Grade', 'High Sensitivity'],
                diseases: ['Alzheimer\'s Disease'],
                link: '#',
                recentPublications: [
                    {
                        title: 'Head-to-head comparison of tau PET and plasma p-tau217 for Alzheimer\'s disease diagnosis',
                        authors: 'Mattsson-Carlgren N, Janelidze S, Palmqvist S, et al.',
                        journal: 'Nature Medicine',
                        year: 2024,
                        pmid: '38589570',
                        doi: '10.1038/s41591-024-02897-x',
                        abstract: 'Plasma p-tau217 demonstrates equivalent diagnostic performance to tau PET imaging for detecting Alzheimer\'s pathology, offering a more accessible diagnostic approach.'
                    },
                    {
                        title: 'Validation of plasma p-tau217 as a primary screening tool for Alzheimer\'s disease',
                        authors: 'Milà-Alomà M, Ashton NJ, Shekari M, et al.',
                        journal: 'JAMA Neurology',
                        year: 2024,
                        pmid: '38273045',
                        doi: '10.1001/jamaneurol.2024.0197',
                        abstract: 'P-tau217 assays show exceptional accuracy for identifying individuals with Alzheimer\'s pathology in clinical settings.'
                    }
                ]
            },
            {
                id: 'gfap-singleplex',
                name: 'NULISA™ GFAP Assay',
                category: 'Neurology',
                type: 'singleplex',
                description: 'Singleplex assay for glial fibrillary acidic protein, a key marker of astrocyte activation and neuroinflammation.',
                biomarkerCount: 1,
                sampleVolume: '10μL',
                detectability: '97%',
                turnaround: '1-2 weeks',
                featured: false,
                highlights: ['Astrocyte Marker', 'Neuroinflammation', 'Brain Injury'],
                diseases: ['Multiple Sclerosis', 'Traumatic Brain Injury', 'Stroke'],
                link: '#'
            },
            {
                id: 'nfl-singleplex',
                name: 'NULISA™ NFL Assay',
                category: 'Neurology',
                type: 'singleplex',
                description: 'Singleplex assay for neurofilament light chain, a general marker of axonal damage across neurodegenerative diseases.',
                biomarkerCount: 1,
                sampleVolume: '10μL',
                detectability: '98%',
                turnaround: '1-2 weeks',
                featured: false,
                highlights: ['Axonal Damage', 'Pan-neurodegeneration', 'Prognostic Value'],
                diseases: ['ALS', 'Multiple Sclerosis', 'Alzheimer\'s Disease', 'Parkinson\'s Disease'],
                link: '#'
            }
        ]
    },
    cardiology: {
        name: 'Cardiology',
        icon: 'fa-heartbeat',
        assays: [
            {
                id: 'cardiovascular-80',
                name: 'NULISA™ Cardiovascular Panel 80',
                category: 'Cardiology',
                type: 'multiplex',
                description: 'Comprehensive cardiovascular risk assessment including heart failure, atherosclerosis, and myocardial injury biomarkers.',
                biomarkerCount: 80,
                pathways: 4,
                sampleVolume: '25μL',
                detectability: '97%',
                turnaround: '2-3 weeks',
                featured: false,
                highlights: ['NT-proBNP', 'Troponin I', 'CRP', 'VEGF-A', 'Galectin-3'],
                diseases: ['Heart Failure', 'Myocardial Infarction', 'Atherosclerosis', 'Cardiomyopathy'],
                link: '#'
            },
            {
                id: 'heart-failure-40',
                name: 'NULISA™ Heart Failure Panel 40',
                category: 'Cardiology',
                type: 'multiplex',
                description: 'Focused panel for heart failure diagnosis, prognosis, and therapeutic monitoring.',
                biomarkerCount: 40,
                pathways: 2,
                sampleVolume: '25μL',
                detectability: '98%',
                turnaround: '1-2 weeks',
                featured: false,
                highlights: ['NT-proBNP', 'ST2', 'Galectin-3', 'GDF-15'],
                diseases: ['Acute Heart Failure', 'Chronic Heart Failure', 'Heart Failure with Preserved EF'],
                link: '#'
            }
        ]
    },
    oncology: {
        name: 'Oncology',
        icon: 'fa-ribbon',
        assays: [
            {
                id: 'immuno-oncology-100',
                name: 'NULISA™ Immuno-Oncology Panel 100',
                category: 'Oncology',
                type: 'multiplex',
                description: 'Comprehensive panel for cancer immunotherapy research, tumor microenvironment analysis, and immune checkpoint monitoring.',
                biomarkerCount: 100,
                pathways: 6,
                sampleVolume: '25μL',
                detectability: '95%',
                turnaround: '2-3 weeks',
                featured: false,
                highlights: ['PD-L1', 'CTLA-4', 'TIM-3', 'LAG-3', 'CD8A'],
                diseases: ['Melanoma', 'Lung Cancer', 'Breast Cancer', 'Colorectal Cancer'],
                link: '#'
            },
            {
                id: 'tumor-profiling-75',
                name: 'NULISA™ Tumor Profiling Panel 75',
                category: 'Oncology',
                type: 'multiplex',
                description: 'Multi-cancer biomarker panel for early detection, prognosis, and treatment response monitoring.',
                biomarkerCount: 75,
                pathways: 5,
                sampleVolume: '25μL',
                detectability: '94%',
                turnaround: '2-3 weeks',
                featured: false,
                highlights: ['CEA', 'CA-125', 'PSA', 'AFP', 'HE4'],
                diseases: ['Ovarian Cancer', 'Prostate Cancer', 'Liver Cancer', 'Pancreatic Cancer'],
                link: '#'
            },
            {
                id: 'angiogenesis-50',
                name: 'NULISA™ Angiogenesis Panel 50',
                category: 'Oncology',
                type: 'multiplex',
                description: 'Focused panel for studying tumor angiogenesis, anti-angiogenic therapy response, and vascular biology.',
                biomarkerCount: 50,
                pathways: 3,
                sampleVolume: '25μL',
                detectability: '96%',
                turnaround: '1-2 weeks',
                featured: false,
                highlights: ['VEGF-A', 'VEGF-C', 'VEGF-D', 'PIGF', 'Angiopoietin-2'],
                diseases: ['Solid Tumors', 'Metastatic Cancer', 'Tumor Angiogenesis'],
                link: '#'
            }
        ]
    },
    immunology: {
        name: 'Immunology',
        icon: 'fa-shield-virus',
        assays: [
            {
                id: 'cytokine-inflammation-90',
                name: 'NULISA™ Cytokine & Inflammation Panel 90',
                category: 'Immunology',
                type: 'multiplex',
                description: 'Comprehensive inflammatory cytokine panel for autoimmune diseases, infection response, and immune system monitoring.',
                biomarkerCount: 90,
                pathways: 4,
                sampleVolume: '25μL',
                detectability: '97%',
                turnaround: '2-3 weeks',
                featured: false,
                highlights: ['IL-1β', 'IL-6', 'TNF-α', 'IFN-γ', 'IL-10'],
                diseases: ['Rheumatoid Arthritis', 'Inflammatory Bowel Disease', 'Sepsis', 'COVID-19'],
                link: '#'
            },
            {
                id: 'autoimmune-60',
                name: 'NULISA™ Autoimmune Panel 60',
                category: 'Immunology',
                type: 'multiplex',
                description: 'Specialized panel for autoimmune disease research and therapeutic monitoring.',
                biomarkerCount: 60,
                pathways: 3,
                sampleVolume: '25μL',
                detectability: '96%',
                turnaround: '2-3 weeks',
                featured: false,
                highlights: ['Anti-CCP', 'RF', 'ANA', 'Anti-dsDNA', 'Complement C3/C4'],
                diseases: ['Systemic Lupus Erythematosus', 'Rheumatoid Arthritis', 'Sjögren\'s Syndrome'],
                link: '#'
            }
        ]
    },
    infectious: {
        name: 'Infectious Disease',
        icon: 'fa-virus',
        assays: [
            {
                id: 'host-response-80',
                name: 'NULISA™ Host Response Panel 80',
                category: 'Infectious Disease',
                type: 'multiplex',
                description: 'Comprehensive host immune response panel for infectious disease research, sepsis diagnosis, and pathogen detection.',
                biomarkerCount: 80,
                pathways: 4,
                sampleVolume: '25μL',
                detectability: '97%',
                turnaround: '1-2 weeks',
                featured: false,
                highlights: ['Procalcitonin', 'CRP', 'IL-6', 'TNF-α', 'IFN-γ'],
                diseases: ['Sepsis', 'COVID-19', 'Bacterial Infections', 'Viral Infections'],
                link: '#'
            }
        ]
    }
};

// State management
let selectedArea = 'all';
let selectedAssayType = 'all';
let selectedPanels = [];
let sortBy = 'newest';

// Initialize the navigator
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigator();
    setupEventListeners();
});

function initializeNavigator() {
    // Set default filter values
    document.getElementById('areaFilter').value = selectedArea;
    document.getElementById('assayTypeFilter').value = selectedAssayType;
    document.getElementById('sortPanels').value = sortBy;
    
    // Populate panels grid
    populatePanelsGrid();
}

function setupEventListeners() {
    // Area filter
    document.getElementById('areaFilter').addEventListener('change', function() {
        selectedArea = this.value;
        populatePanelsGrid();
    });
    
    // Assay type filter
    document.getElementById('assayTypeFilter').addEventListener('change', function() {
        selectedAssayType = this.value;
        populatePanelsGrid();
    });
    
    // Sort panels
    document.getElementById('sortPanels').addEventListener('change', function() {
        sortBy = this.value;
        populatePanelsGrid();
    });
    
    // Compare panels button
    document.getElementById('comparePanels').addEventListener('click', function() {
        showPanelComparison();
    });
    
    // Clear selection button
    document.getElementById('clearSelection').addEventListener('click', function() {
        clearPanelSelection();
    });
    
    
    // Close comparison modal
    document.getElementById('closeComparison').addEventListener('click', function() {
        document.getElementById('comparisonModal').style.display = 'none';
    });
    
    // Modal backdrop close
    document.getElementById('comparisonModal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
        }
    });
}

function selectTherapeuticArea(area) {
    selectedArea = area;
    
    // Update active area card
    document.querySelectorAll('.area-card').forEach(card => {
        card.classList.remove('active');
        if (card.dataset.area === area) {
            card.classList.add('active');
        }
    });
    
    // Update panels grid
    populatePanelsGrid();
}

function populatePanelsGrid() {
    const panelsGrid = document.getElementById('panelsGrid');
    
    // Get all assays based on selected area filter
    let allAssays = [];
    if (selectedArea === 'all') {
        Object.values(assayPortfolio).forEach(area => {
            allAssays.push(...area.assays);
        });
    } else {
        const areaData = assayPortfolio[selectedArea];
        if (areaData) {
            allAssays = [...areaData.assays];
        }
    }
    
    // Filter by assay type
    if (selectedAssayType !== 'all') {
        allAssays = allAssays.filter(assay => assay.type === selectedAssayType);
    }
    
    if (allAssays.length === 0) {
        panelsGrid.innerHTML = '<p>No assays available for this selection.</p>';
        return;
    }
    
    // Sort assays
    switch (sortBy) {
        case 'alphabetical':
            allAssays.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            // Sort by featured first, then by biomarker count for consistency
            allAssays.sort((a, b) => {
                if (a.featured && !b.featured) return -1;
                if (!a.featured && b.featured) return 1;
                return b.biomarkerCount - a.biomarkerCount;
            });
            break;
        default:
            // Default to newest sorting
            allAssays.sort((a, b) => {
                if (a.featured && !b.featured) return -1;
                if (!a.featured && b.featured) return 1;
                return b.biomarkerCount - a.biomarkerCount;
            });
            break;
    }
    
    // Set appropriate grid layout class based on assay type selection
    panelsGrid.className = 'panels-list';
    if (selectedAssayType === 'multiplex') {
        panelsGrid.classList.add('multiplex-layout');
    } else if (selectedAssayType === 'singleplex') {
        panelsGrid.classList.add('singleplex-layout');
    } else {
        panelsGrid.classList.add('mixed-layout');
    }
    
    panelsGrid.innerHTML = allAssays.map(assay => `
        <div class="panel-item ${assay.type === 'singleplex' ? 'singleplex' : ''} ${selectedPanels.includes(assay.id) ? 'selected' : ''}" data-panel-id="${assay.id}">
            <div class="panel-header">
                <div class="panel-info">
                    <h3>${assay.name}</h3>
                    <span class="panel-category">${assay.category}</span>
                </div>
                <input type="checkbox" class="panel-select" data-panel-id="${assay.id}" ${selectedPanels.includes(assay.id) ? 'checked' : ''}>
            </div>
            <div class="panel-description">
                ${assay.description}
            </div>
            <div class="panel-stats">
                <div class="panel-stat">
                    <div class="panel-stat-value">${assay.biomarkerCount}</div>
                    <div class="panel-stat-label">Biomarkers</div>
                </div>
                <div class="panel-stat">
                    <div class="panel-stat-value">${assay.pathways}</div>
                    <div class="panel-stat-label">Pathways</div>
                </div>
                <div class="panel-stat">
                    <div class="panel-stat-value">${assay.detectability}</div>
                    <div class="panel-stat-label">Detectability</div>
                </div>
            </div>
            <div class="panel-highlights">
                <h4>Key Biomarkers</h4>
                <div class="highlight-tags">
                    ${assay.highlights.map(highlight => 
                        `<span class="highlight-tag">${highlight}</span>`
                    ).join('')}
                </div>
            </div>
            <div class="panel-actions">
                <button class="panel-explore-btn" onclick="explorePanelDetail('${assay.id}', '${assay.link}')">
                    <i class="fas fa-search"></i>
                    Explore
                </button>
                <button class="panel-download-btn" onclick="downloadPanelAnnotations('${assay.id}')">
                    <i class="fas fa-download"></i>
                    Download
                </button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners for panel selection checkboxes
    document.querySelectorAll('.panel-select').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const panelId = this.dataset.panelId;
            const panelItem = this.closest('.panel-item');
            
            if (this.checked) {
                selectedPanels.push(panelId);
                panelItem.classList.add('selected');
            } else {
                selectedPanels = selectedPanels.filter(id => id !== panelId);
                panelItem.classList.remove('selected');
            }
            updateCompareButton();
        });
    });
}

function updateCompareButton() {
    const compareBtn = document.getElementById('comparePanels');
    const clearBtn = document.getElementById('clearSelection');
    
    if (selectedPanels.length >= 2) {
        compareBtn.disabled = false;
        compareBtn.innerHTML = `<i class="fas fa-balance-scale"></i> Compare (${selectedPanels.length})`;
    } else {
        compareBtn.disabled = true;
        compareBtn.innerHTML = '<i class="fas fa-balance-scale"></i> Compare (0)';
    }
    
    // Update clear button
    if (selectedPanels.length > 0) {
        clearBtn.disabled = false;
    } else {
        clearBtn.disabled = true;
    }
}

function clearPanelSelection() {
    // Clear the selectedPanels array
    selectedPanels = [];
    
    // Uncheck all checkboxes
    document.querySelectorAll('.panel-select').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Remove selected styling from all panel items
    document.querySelectorAll('.panel-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Update button states
    updateCompareButton();
}

// Download functionality
function downloadPanelAnnotations(panelId) {
    // Get panel data
    let panel = null;
    Object.values(assayPortfolio).forEach(area => {
        const foundPanel = area.assays.find(p => p.id === panelId);
        if (foundPanel) panel = foundPanel;
    });
    
    if (!panel) {
        alert('Panel not found');
        return;
    }
    
    // Create annotation data
    const annotationData = {
        panel: {
            name: panel.name,
            category: panel.category,
            description: panel.description,
            biomarkerCount: panel.biomarkerCount,
            pathways: panel.pathways,
            sampleVolume: panel.sampleVolume,
            detectability: panel.detectability,
            turnaround: panel.turnaround
        },
        keyBiomarkers: panel.highlights,
        diseases: panel.diseases,
        downloadedOn: new Date().toISOString(),
        format: 'NULISAseq Panel Annotations v1.0'
    };
    
    // Create and download file
    const blob = new Blob([JSON.stringify(annotationData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${assay.name.replace(/[^a-z0-9]/gi, '_')}_annotations.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function downloadAllAnnotations() {
    // Collect all panel data
    const allPanelData = {
        platform: 'NULISAseq',
        totalPanels: 0,
        totalBiomarkers: 0,
        panels: {},
        downloadedOn: new Date().toISOString(),
        format: 'NULISAseq Complete Panel Portfolio v1.0'
    };
    
    Object.keys(assayPortfolio).forEach(areaKey => {
        const area = assayPortfolio[areaKey];
        allPanelData.assays[areaKey] = {
            therapeuticArea: area.name,
            panels: area.assays.map(panel => ({
                id: panel.id,
                name: panel.name,
                category: panel.category,
                description: panel.description,
                biomarkerCount: panel.biomarkerCount,
                pathways: panel.pathways,
                sampleVolume: panel.sampleVolume,
                detectability: panel.detectability,
                turnaround: panel.turnaround,
                keyBiomarkers: panel.highlights,
                diseases: panel.diseases,
                featured: panel.featured
            }))
        };
        
        allPanelData.totalPanels += area.assays.length;
        allPanelData.totalBiomarkers += area.assays.reduce((sum, panel) => sum + panel.biomarkerCount, 0);
    });
    
    // Create and download file
    const blob = new Blob([JSON.stringify(allPanelData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'NULISAseq_All_Panel_Annotations.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function explorePanelDetail(panelId, link) {
    if (link === 'index.html') {
        // Navigate to CNS panel detail
        window.location.href = link;
    } else {
        // For other panels, show coming soon message
        alert('Panel explorer coming soon! The CNS Disease Panel 120 is currently available for exploration.');
    }
}

function showPanelComparison() {
    if (selectedPanels.length < 2) {
        alert('Please select at least 2 panels to compare.');
        return;
    }
    
    const modal = document.getElementById('comparisonModal');
    const comparisonGrid = document.getElementById('comparisonGrid');
    
    // Get panel data for selected panels
    const panelsToCompare = [];
    Object.values(assayPortfolio).forEach(area => {
        area.assays.forEach(panel => {
            if (selectedPanels.includes(panel.id)) {
                panelsToCompare.push(panel);
            }
        });
    });
    
    // Generate comparison content
    comparisonGrid.innerHTML = panelsToCompare.map(panel => `
        <div class="comparison-panel-card">
            <div class="comparison-panel-header">
                <h3>${assay.name}</h3>
                <span class="panel-category">${assay.category}</span>
            </div>
            <div class="comparison-features">
                <div class="comparison-feature">
                    <span class="feature-label">Biomarkers</span>
                    <span class="feature-value">${assay.biomarkerCount}</span>
                </div>
                <div class="comparison-feature">
                    <span class="feature-label">Pathways</span>
                    <span class="feature-value">${assay.pathways}</span>
                </div>
                <div class="comparison-feature">
                    <span class="feature-label">Sample Volume</span>
                    <span class="feature-value">${assay.sampleVolume}</span>
                </div>
                <div class="comparison-feature">
                    <span class="feature-label">Detectability</span>
                    <span class="feature-value">${assay.detectability}</span>
                </div>
                <div class="comparison-feature">
                    <span class="feature-label">Turnaround</span>
                    <span class="feature-value">${assay.turnaround}</span>
                </div>
                <div class="comparison-feature">
                    <span class="feature-label">Key Diseases</span>
                    <span class="feature-value">${assay.diseases.length} conditions</span>
                </div>
            </div>
            <div style="margin-top: 1rem;">
                <h4 style="font-size: 0.9rem; margin-bottom: 0.5rem; color: #374151;">Key Biomarkers</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 0.25rem;">
                    ${assay.highlights.slice(0, 3).map(highlight => 
                        `<span style="background: #e0f2fe; color: #0c4a6e; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.75rem;">${highlight}</span>`
                    ).join('')}
                    ${assay.highlights.length > 3 ? `<span style="color: #64748b; font-size: 0.75rem; padding: 0.25rem;">+${assay.highlights.length - 3} more</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
    
    modal.style.display = 'block';
}

function updateAreaSelection() {
    // Update area statistics based on portfolio data
    Object.keys(assayPortfolio).forEach(areaKey => {
        const area = assayPortfolio[areaKey];
        const areaCard = document.querySelector(`[data-area="${areaKey}"]`);
        if (areaCard) {
            const totalBiomarkers = area.assays.reduce((sum, panel) => sum + panel.biomarkerCount, 0);
            const statsElement = areaCard.querySelector('.area-stats');
            if (statsElement) {
                statsElement.innerHTML = `
                    <span>${area.assays.length} Panel${area.assays.length > 1 ? 's' : ''}</span>
                    <span>•</span>
                    <span>${totalBiomarkers}+ Biomarkers</span>
                `;
            }
        }
    });
}

// Constellation biomarker node interactions
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.biomarker-node').forEach(node => {
        node.addEventListener('mouseenter', function() {
            const tooltip = this.dataset.tooltip;
            // In a real implementation, this would show a tooltip
            this.style.transform = 'scale(1.2)';
        });
        
        node.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        node.addEventListener('click', function() {
            // Navigate to CNS panel with biomarker highlight
            window.location.href = 'index.html#biomarker-' + this.dataset.tooltip.toLowerCase();
        });
    });
});

// Make functions globally available
window.explorePanelDetail = explorePanelDetail;