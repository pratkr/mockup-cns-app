// Biomarker data structure
const biomarkersData = [
    // Amyloid & Tau Pathologies
    {
        name: 'pTau-217',
        gene: 'MAPT',
        category: 'amyloid-tau',
        categoryName: 'Amyloid & Tau',
        function: 'Microtubule-associated protein tau',
        biologicalProcess: 'Microtubule stabilization, neuronal development',
        diseaseInvolvement: ['Alzheimer\'s Disease', 'Frontotemporal Dementia', 'Tauopathies'],
        secretomeLocation: 'CSF, Plasma',
        molecularFunction: 'Microtubule binding, protein phosphorylation',
        uniprotId: 'P10636',
        clinicalRelevance: 'Early AD biomarker with high diagnostic accuracy',
        expressionLevel: 'High in neurons, elevated in AD',
        pathwayInvolvement: ['Tau protein signaling', 'Neurodegeneration'],
        therapeuticTarget: true,
        confidence: 'high',
        recentPublications: [
            {
                title: 'Plasma p-tau217 as a biomarker for Alzheimer disease pathology',
                authors: 'Palmqvist S, Janelidze S, Quiroz YT, et al.',
                journal: 'Nature Medicine',
                year: 2024,
                pmid: '38589570',
                doi: '10.1038/s41591-024-02897-x',
                abstract: 'Plasma p-tau217 demonstrates superior diagnostic accuracy for Alzheimer pathology compared to other tau biomarkers.'
            },
            {
                title: 'Longitudinal plasma p-tau217 trajectories in cognitive decline',
                authors: 'Benedet AL, Milà-Alomà M, Vrillon A, et al.',
                journal: 'Nature Aging',
                year: 2024,
                pmid: '38273025',
                doi: '10.1038/s43587-024-00569-1',
                abstract: 'P-tau217 levels increase significantly years before clinical symptoms appear, making it ideal for early detection.'
            },
            {
                title: 'Head-to-head comparison of plasma p-tau biomarkers in memory clinic patients',
                authors: 'Groot C, Cicognola C, Bali D, et al.',
                journal: 'Alzheimer\'s & Dementia',
                year: 2023,
                pmid: '37667688',
                doi: '10.1002/alz.13441',
                abstract: 'Among plasma p-tau variants, p-tau217 showed the strongest association with amyloid pathology.'
            }
        ]
    },
    {
        name: 'Aβeta40',
        gene: 'APP',
        category: 'amyloid-tau',
        categoryName: 'Amyloid & Tau',
        function: 'Amyloid beta peptide 40 amino acids',
        biologicalProcess: 'Amyloid plaque formation, synaptic dysfunction',
        diseaseInvolvement: ['Alzheimer\'s Disease', 'Cerebral Amyloid Angiopathy'],
        secretomeLocation: 'CSF, Plasma, Brain',
        molecularFunction: 'Amyloid fibril formation, membrane interaction',
        uniprotId: 'P05067',
        clinicalRelevance: 'Core AD biomarker, ratio with Aβ42 important',
        expressionLevel: 'Elevated in AD brain and plasma',
        pathwayInvolvement: ['Amyloid cascade', 'Synaptic transmission'],
        therapeuticTarget: true,
        confidence: 'high'
    },
    {
        name: 'pTau-181',
        gene: 'MAPT',
        category: 'amyloid-tau',
        categoryName: 'Amyloid & Tau',
        function: 'Phosphorylated tau at threonine 181',
        biologicalProcess: 'Neurofibrillary tangle formation',
        diseaseInvolvement: ['Alzheimer\'s Disease', 'Primary Age-related Tauopathy'],
        secretomeLocation: 'CSF, Plasma',
        molecularFunction: 'Microtubule destabilization when phosphorylated',
        uniprotId: 'P10636',
        clinicalRelevance: 'Established AD biomarker, FDA approved tests available',
        expressionLevel: 'Increased in AD CSF and plasma',
        pathwayInvolvement: ['Tau hyperphosphorylation', 'NFT formation'],
        therapeuticTarget: true,
        confidence: 'high'
    },
    {
        name: 'APOE',
        gene: 'APOE',
        category: 'vascular-metabolism',
        categoryName: 'Vascular & Metabolism',
        function: 'Apolipoprotein E',
        biologicalProcess: 'Lipid transport, cholesterol metabolism',
        diseaseInvolvement: ['Alzheimer\'s Disease', 'Cardiovascular Disease', 'Atherosclerosis'],
        secretomeLocation: 'Plasma, CSF',
        molecularFunction: 'Lipid binding, receptor binding',
        uniprotId: 'P02649',
        clinicalRelevance: 'Major genetic risk factor for AD (ε4 allele)',
        expressionLevel: 'High in liver, brain astrocytes',
        pathwayInvolvement: ['Lipid metabolism', 'Amyloid clearance', 'Neuroinflammation'],
        therapeuticTarget: true,
        confidence: 'high',
        recentPublications: [
            {
                title: 'APOE genotype modifies the association between plasma neurofilament and risk of dementia',
                authors: 'Karikari TK, Pascoal TA, Ashton NJ, et al.',
                journal: 'Nature Medicine',
                year: 2024,
                pmid: '38418734',
                doi: '10.1038/s41591-024-02871-9',
                abstract: 'APOE ε4 carriers show different patterns of neurodegeneration biomarkers compared to non-carriers.'
            },
            {
                title: 'Plasma APOE levels in cognitive impairment and dementia',
                authors: 'Song F, Poljak A, Smythe GA, et al.',
                journal: 'Journal of Alzheimer\'s Disease',
                year: 2023,
                pmid: '37248894',
                doi: '10.3233/JAD-230234',
                abstract: 'Plasma APOE protein levels correlate with cognitive decline and brain amyloid burden.'
            }
        ]
    },
    {
        name: 'GFAP',
        gene: 'GFAP',
        category: 'neurodegeneration',
        categoryName: 'Neurodegeneration',
        function: 'Glial fibrillary acidic protein',
        biologicalProcess: 'Astrocyte activation, reactive gliosis',
        diseaseInvolvement: ['Multiple Sclerosis', 'Alzheimer\'s Disease', 'Stroke', 'Traumatic Brain Injury'],
        secretomeLocation: 'CSF, Plasma',
        molecularFunction: 'Intermediate filament protein, cytoskeletal organization',
        uniprotId: 'P14136',
        clinicalRelevance: 'Astrogliosis marker, neuroinflammation indicator',
        expressionLevel: 'Elevated in reactive astrocytes',
        pathwayInvolvement: ['Neuroinflammation', 'Glial activation', 'Blood-brain barrier dysfunction'],
        therapeuticTarget: false,
        confidence: 'high',
        recentPublications: [
            {
                title: 'Plasma GFAP as an astrocyte-derived marker in amyotrophic lateral sclerosis',
                authors: 'Oeckl P, Anderl-Straub S, Von Arnim CAF, et al.',
                journal: 'Nature Medicine',
                year: 2024,
                pmid: '38355808',
                doi: '10.1038/s41591-024-02847-9',
                abstract: 'Plasma GFAP levels correlate with astrogliosis and disease progression in neurodegenerative diseases.'
            },
            {
                title: 'GFAP in blood as a potential biomarker for Alzheimer\'s disease',
                authors: 'Pereira JB, Janelidze S, Smith R, et al.',
                journal: 'Alzheimer\'s Research & Therapy',
                year: 2023,
                pmid: '37805543',
                doi: '10.1186/s13195-023-01315-8',
                abstract: 'Blood GFAP shows promise as an accessible biomarker for astrocytic pathology in AD.'
            }
        ]
    },
    {
        name: 'SNCB (β-Synuclein)',
        gene: 'SNCB',
        category: 'synuclein-synaptic',
        categoryName: 'Synuclein & Synaptic',
        function: 'Beta-synuclein protein',
        biologicalProcess: 'Synaptic vesicle regulation, neuronal plasticity',
        diseaseInvolvement: ['Parkinson\'s Disease', 'Dementia with Lewy Bodies', 'Multiple System Atrophy'],
        secretomeLocation: 'CSF, Plasma',
        molecularFunction: 'Synaptic vesicle membrane association',
        uniprotId: 'Q16143',
        clinicalRelevance: 'May protect against α-synuclein aggregation',
        expressionLevel: 'High in neurons, presynaptic terminals',
        pathwayInvolvement: ['Synuclein protein family', 'Synaptic transmission'],
        therapeuticTarget: true,
        confidence: 'medium'
    },
    {
        name: 'NFL',
        gene: 'NEFL',
        category: 'neurodegeneration',
        categoryName: 'Neurodegeneration',
        function: 'Neurofilament light chain',
        biologicalProcess: 'Axonal integrity, neuronal cytoskeleton',
        diseaseInvolvement: ['Multiple Sclerosis', 'ALS', 'Frontotemporal Dementia', 'Alzheimer\'s Disease'],
        secretomeLocation: 'CSF, Plasma',
        molecularFunction: 'Intermediate filament assembly, axonal transport',
        uniprotId: 'P07196',
        clinicalRelevance: 'General neurodegeneration marker, FDA approved',
        expressionLevel: 'Released upon axonal damage',
        pathwayInvolvement: ['Axonal degeneration', 'Neuronal cytoskeleton'],
        therapeuticTarget: false,
        confidence: 'high'
    },
    {
        name: 'IL-6',
        gene: 'IL6',
        category: 'inflammation',
        categoryName: 'Inflammation',
        function: 'Interleukin 6',
        biologicalProcess: 'Pro-inflammatory cytokine signaling',
        diseaseInvolvement: ['Neuroinflammation', 'Multiple Sclerosis', 'Alzheimer\'s Disease'],
        secretomeLocation: 'Plasma, CSF',
        molecularFunction: 'Cytokine activity, immune response regulation',
        uniprotId: 'P05231',
        clinicalRelevance: 'Inflammation biomarker, therapeutic target',
        expressionLevel: 'Elevated in inflammatory conditions',
        pathwayInvolvement: ['JAK-STAT signaling', 'Acute phase response'],
        therapeuticTarget: true,
        confidence: 'high'
    },
    {
        name: 'TNF (TNF-α)',
        gene: 'TNF',
        category: 'inflammation',
        categoryName: 'Inflammation',
        function: 'Tumor necrosis factor alpha',
        biologicalProcess: 'Pro-inflammatory cytokine, apoptosis regulation',
        diseaseInvolvement: ['Rheumatoid Arthritis', 'Multiple Sclerosis', 'Neuroinflammation'],
        secretomeLocation: 'Plasma, CSF',
        molecularFunction: 'Cytokine activity, apoptosis induction',
        uniprotId: 'P01375',
        clinicalRelevance: 'Major inflammatory mediator, established drug target',
        expressionLevel: 'Elevated in inflammatory diseases',
        pathwayInvolvement: ['NF-κB signaling', 'Apoptosis', 'Inflammation'],
        therapeuticTarget: true,
        confidence: 'high'
    },
    {
        name: 'VEGF-A',
        gene: 'VEGFA',
        category: 'vascular-metabolism',
        categoryName: 'Vascular & Metabolism',
        function: 'Vascular endothelial growth factor A',
        biologicalProcess: 'Angiogenesis, vascular permeability',
        diseaseInvolvement: ['Diabetic Retinopathy', 'Age-related Macular Degeneration', 'Stroke'],
        secretomeLocation: 'Plasma, Tissue',
        molecularFunction: 'Growth factor activity, angiogenesis regulation',
        uniprotId: 'P15692',
        clinicalRelevance: 'Angiogenesis biomarker, drug target for eye diseases',
        expressionLevel: 'Induced by hypoxia and inflammation',
        pathwayInvolvement: ['VEGF signaling', 'Angiogenesis', 'Vascular development'],
        therapeuticTarget: true,
        confidence: 'high'
    }
];

// DOM elements
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const advancedFiltersBtn = document.getElementById('advancedFilters');
const advancedFiltersPanel = document.getElementById('advancedFiltersPanel');
const biomarkersTableBody = document.getElementById('biomarkersTableBody');
const biomarkerModal = document.getElementById('biomarkerModal');
const modalBiomarkerName = document.getElementById('modalBiomarkerName');
const modalBiomarkerContent = document.getElementById('modalBiomarkerContent');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    populateBiomarkersTable();
    setupEventListeners();
});

// Download functionality
function downloadCNSPanelAnnotations() {
    const panelData = {
        panel: {
            name: 'NULISA™ CNS Disease Panel 120',
            category: 'Neurology',
            description: 'Comprehensive neurological panel covering Alzheimer\'s disease, Parkinson\'s disease, ALS, and other neurodegenerative conditions across 5 key pathological pathways.',
            totalBiomarkers: 120,
            pathways: 5,
            sampleVolume: '25μL',
            detectability: '98% in plasma, 88% in CSF',
            categories: [
                'Amyloid & Tau Pathologies',
                'Synuclein & Synaptic',
                'Vascular & Metabolism', 
                'Neurodegeneration',
                'Inflammation'
            ]
        },
        biomarkers: biomarkersData,
        downloadedOn: new Date().toISOString(),
        format: 'NULISAseq CNS Panel Detailed Annotations v1.0'
    };
    
    // Create and download file
    const blob = new Blob([JSON.stringify(panelData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CNS_Disease_Panel_120_Complete_Annotations.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function exportPanelData() {
    // Create CSV format for easy import into research tools
    const csvHeaders = [
        'Biomarker Name',
        'Gene',
        'Category',
        'Molecular Function',
        'Biological Process',
        'Disease Involvement',
        'Secretome Location',
        'Clinical Relevance',
        'UniProt ID',
        'Therapeutic Target',
        'Confidence Level'
    ];
    
    const csvRows = biomarkersData.map(biomarker => [
        biomarker.name,
        biomarker.gene,
        biomarker.categoryName,
        biomarker.molecularFunction,
        biomarker.biologicalProcess,
        biomarker.diseaseInvolvement.join('; '),
        biomarker.secretomeLocation,
        biomarker.clinicalRelevance,
        biomarker.uniprotId,
        biomarker.therapeuticTarget ? 'Yes' : 'No',
        biomarker.confidence
    ]);
    
    const csvContent = [csvHeaders, ...csvRows].map(row => 
        row.map(cell => `"${cell}"`).join(',')
    ).join('\n');
    
    // Create and download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CNS_Disease_Panel_120_Biomarkers.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', filterBiomarkers);
    
    // Category filter
    categoryFilter.addEventListener('change', filterBiomarkers);
    
    // Advanced filters toggle
    advancedFiltersBtn.addEventListener('click', toggleAdvancedFilters);
    
    // Download and export buttons
    document.getElementById('downloadAnnotations').addEventListener('click', downloadCNSPanelAnnotations);
    document.getElementById('exportData').addEventListener('click', exportPanelData);
    
    // Neuron diagram interactivity
    setupNeuronDiagram();
    
    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            categoryFilter.value = category;
            filterBiomarkers();
            // Scroll to biomarkers table
            document.querySelector('.all-biomarkers').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    });
    
    // Featured biomarker cards
    document.querySelectorAll('.biomarker-card[data-biomarker]').forEach(card => {
        const detailBtn = card.querySelector('.detail-btn');
        detailBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const biomarkerId = card.dataset.biomarker;
            let biomarker;
            
            // Find biomarker by matching name or ID
            if (biomarkerId === 'ptau217') {
                biomarker = biomarkersData.find(b => b.name === 'pTau-217');
            } else if (biomarkerId === 'gfap') {
                biomarker = biomarkersData.find(b => b.name === 'GFAP');
            } else if (biomarkerId === 'apoe') {
                biomarker = biomarkersData.find(b => b.name === 'APOE');
            }
            
            if (biomarker) {
                showBiomarkerDetail(biomarker);
            }
        });
    });
    
    // Modal close functionality
    document.querySelector('.modal-close').addEventListener('click', closeBiomarkerModal);
    biomarkerModal.addEventListener('click', function(e) {
        if (e.target === biomarkerModal) {
            closeBiomarkerModal();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && biomarkerModal.style.display === 'block') {
            closeBiomarkerModal();
        }
    });
}

function toggleAdvancedFilters() {
    const panel = advancedFiltersPanel;
    const btn = advancedFiltersBtn;
    
    if (panel.style.display === 'none' || !panel.style.display) {
        panel.style.display = 'block';
        btn.classList.add('active');
    } else {
        panel.style.display = 'none';
        btn.classList.remove('active');
    }
}

function populateBiomarkersTable() {
    const tbody = biomarkersTableBody;
    tbody.innerHTML = '';
    
    biomarkersData.forEach(biomarker => {
        const row = document.createElement('tr');
        
        // Create category badge
        const categoryBadge = `<span class="table-badge ${biomarker.category}">${biomarker.categoryName}</span>`;
        
        // Create disease tags
        const diseaseTags = biomarker.diseaseInvolvement.slice(0, 2).map(disease => 
            `<span class="disease-tag" style="font-size: 0.7rem;">${disease}</span>`
        ).join(' ');
        
        row.innerHTML = `
            <td><strong>${biomarker.name}</strong></td>
            <td>${biomarker.gene}</td>
            <td>${categoryBadge}</td>
            <td>${biomarker.function}</td>
            <td>${diseaseTags}${biomarker.diseaseInvolvement.length > 2 ? ` +${biomarker.diseaseInvolvement.length - 2} more` : ''}</td>
            <td>${biomarker.secretomeLocation}</td>
            <td><button class="table-btn" onclick="showBiomarkerDetailByName('${biomarker.name}')">View Details</button></td>
        `;
        
        tbody.appendChild(row);
    });
}

function filterBiomarkers() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    
    // If a pathology is selected, don't interfere with pathology-specific filtering
    if (selectedPathology !== null) {
        return;
    }
    
    const filteredData = biomarkersData.filter(biomarker => {
        const matchesSearch = biomarker.name.toLowerCase().includes(searchTerm) ||
                            biomarker.gene.toLowerCase().includes(searchTerm) ||
                            biomarker.function.toLowerCase().includes(searchTerm) ||
                            biomarker.diseaseInvolvement.some(disease => 
                                disease.toLowerCase().includes(searchTerm));
        
        const matchesCategory = selectedCategory === 'all' || biomarker.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    // Update table with filtered results
    updateBiomarkersTable(filteredData);
    
    // Reset table heading if no pathology is selected
    const biomarkersSection = document.querySelector('.all-biomarkers h2');
    if (biomarkersSection && selectedPathology === null) {
        biomarkersSection.innerHTML = 'Complete Biomarker List';
    }
    
    // Update category cards highlighting
    updateCategoryHighlighting(selectedCategory);
}

function updateBiomarkersTable(data) {
    const tbody = biomarkersTableBody;
    tbody.innerHTML = '';
    
    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #64748b;">No biomarkers found matching your criteria</td></tr>';
        return;
    }
    
    data.forEach(biomarker => {
        const row = document.createElement('tr');
        
        const categoryBadge = `<span class="table-badge ${biomarker.category}">${biomarker.categoryName}</span>`;
        
        const diseaseTags = biomarker.diseaseInvolvement.slice(0, 2).map(disease => 
            `<span class="disease-tag" style="font-size: 0.7rem;">${disease}</span>`
        ).join(' ');
        
        row.innerHTML = `
            <td><strong>${biomarker.name}</strong></td>
            <td>${biomarker.gene}</td>
            <td>${categoryBadge}</td>
            <td>${biomarker.function}</td>
            <td>${diseaseTags}${biomarker.diseaseInvolvement.length > 2 ? ` +${biomarker.diseaseInvolvement.length - 2} more` : ''}</td>
            <td>${biomarker.secretomeLocation}</td>
            <td><button class="table-btn" onclick="showBiomarkerDetailByName('${biomarker.name}')">View Details</button></td>
        `;
        
        tbody.appendChild(row);
    });
}

function updateCategoryHighlighting(selectedCategory) {
    document.querySelectorAll('.category-card').forEach(card => {
        if (selectedCategory === 'all' || card.dataset.category === selectedCategory) {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        } else {
            card.style.opacity = '0.5';
            card.style.transform = 'scale(0.95)';
        }
    });
}

function showBiomarkerDetailByName(biomarkerName) {
    const biomarker = biomarkersData.find(b => b.name === biomarkerName);
    if (biomarker) {
        showBiomarkerDetail(biomarker);
    }
}

function showBiomarkerDetail(biomarker) {
    modalBiomarkerName.textContent = biomarker.name;
    
    const modalContent = `
        <div class="biomarker-detail">
            <div class="detail-section">
                <h3>Basic Information</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Gene:</label>
                        <span>${biomarker.gene}</span>
                    </div>
                    <div class="detail-item">
                        <label>UniProt ID:</label>
                        <span><a href="https://www.uniprot.org/uniprot/${biomarker.uniprotId}" target="_blank">${biomarker.uniprotId}</a></span>
                    </div>
                    <div class="detail-item">
                        <label>Category:</label>
                        <span class="table-badge ${biomarker.category}">${biomarker.categoryName}</span>
                    </div>
                    <div class="detail-item">
                        <label>Therapeutic Target:</label>
                        <span class="${biomarker.therapeuticTarget ? 'therapeutic-yes' : 'therapeutic-no'}">${biomarker.therapeuticTarget ? 'Yes' : 'No'}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Molecular Function</h3>
                <p>${biomarker.molecularFunction}</p>
            </div>
            
            <div class="detail-section">
                <h3>Biological Process</h3>
                <p>${biomarker.biologicalProcess}</p>
            </div>
            
            <div class="detail-section">
                <h3>Clinical Relevance</h3>
                <p>${biomarker.clinicalRelevance}</p>
            </div>
            
            <div class="detail-section">
                <h3>Disease Involvement</h3>
                <div class="disease-tags-detail">
                    ${biomarker.diseaseInvolvement.map(disease => 
                        `<span class="disease-tag-large">${disease}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Expression & Localization</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Secretome Location:</label>
                        <span>${biomarker.secretomeLocation}</span>
                    </div>
                    <div class="detail-item">
                        <label>Expression Level:</label>
                        <span>${biomarker.expressionLevel}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Pathway Involvement</h3>
                <div class="pathway-tags">
                    ${biomarker.pathwayInvolvement.map(pathway => 
                        `<span class="pathway-tag">${pathway}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Confidence Level</h3>
                <div class="confidence-indicator ${biomarker.confidence}">
                    <span class="confidence-dot"></span>
                    <span class="confidence-text">${biomarker.confidence.charAt(0).toUpperCase() + biomarker.confidence.slice(1)} Confidence</span>
                </div>
            </div>
            
            ${biomarker.recentPublications ? `
            <div class="detail-section">
                <h3>Recent Publications</h3>
                <div class="publications-list">
                    ${biomarker.recentPublications.map(pub => `
                        <div class="publication-item">
                            <div class="publication-header">
                                <h4 class="publication-title">${pub.title}</h4>
                                <span class="publication-year">${pub.year}</span>
                            </div>
                            <div class="publication-authors">${pub.authors}</div>
                            <div class="publication-journal">
                                <i class="fas fa-journal-whills"></i>
                                <span><strong>${pub.journal}</strong></span>
                            </div>
                            <div class="publication-abstract">${pub.abstract}</div>
                            <div class="publication-links">
                                <a href="https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/" target="_blank" class="publication-link">
                                    <i class="fas fa-external-link-alt"></i>
                                    PubMed
                                </a>
                                <a href="https://doi.org/${pub.doi}" target="_blank" class="publication-link">
                                    <i class="fas fa-link"></i>
                                    DOI
                                </a>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="publications-note">
                    <i class="fas fa-info-circle"></i>
                    <span>Showing most recent publications related to this biomarker. For comprehensive literature, search PubMed using the biomarker name or gene symbol.</span>
                </div>
            </div>
            ` : ''}
        </div>
    `;
    
    modalBiomarkerContent.innerHTML = modalContent;
    biomarkerModal.style.display = 'block';
}

function closeBiomarkerModal() {
    biomarkerModal.style.display = 'none';
}

// NDD Pathology data for neuron diagram
const pathologyData = {
    'protein-aggregation': {
        title: 'Pathological protein aggregation',
        description: 'Formation of toxic protein aggregates including amyloid plaques, neurofibrillary tangles, and Lewy bodies that disrupt cellular function',
        biomarkers: ['pTau-217', 'pTau-181', 'Aβeta40', 'SNCA (α-Syn)', 'TDP-43', 'FUS'],
        keyFeatures: [
            'Amyloid beta (Aβ) plaques in Alzheimer\'s disease',
            'Tau neurofibrillary tangles in tauopathies',
            'Alpha-synuclein inclusions in Parkinson\'s disease',
            'TDP-43 inclusions in ALS and frontotemporal dementia'
        ]
    },
    'synaptic-defects': {
        title: 'Synaptic and neuronal network defects',
        description: 'Disruption of synaptic transmission, plasticity, and neuronal connectivity leading to network dysfunction',
        biomarkers: ['SNCB (β-Syn)', 'SNAP25', 'SYT1', 'NPTX2', 'BDNF', 'AGRN'],
        keyFeatures: [
            'Synaptic vesicle dysfunction',
            'Loss of synaptic spines and connections',
            'Impaired neurotransmitter release',
            'Disrupted synaptic plasticity mechanisms'
        ]
    },
    'proteostasis': {
        title: 'Aberrant proteostasis',
        description: 'Failure of cellular protein quality control systems including protein folding, degradation, and clearance mechanisms',
        biomarkers: ['PSMD1', 'UCHL1', 'LAMP1', 'ATG5', 'HSP70', 'VCP'],
        keyFeatures: [
            'Proteasome system dysfunction',
            'Autophagy-lysosome pathway impairment',
            'ER stress and unfolded protein response',
            'Chaperone system deficiencies'
        ]
    },
    'cytoskeletal': {
        title: 'Cytoskeletal abnormalities',
        description: 'Disruption of the cellular scaffold including microtubules, neurofilaments, and actin networks essential for neuronal structure',
        biomarkers: ['NFL', 'NFM', 'NFH', 'TUBB3', 'MAP2', 'ACTB'],
        keyFeatures: [
            'Neurofilament disorganization and release',
            'Microtubule instability',
            'Actin cytoskeleton disruption',
            'Loss of neuronal polarity and structure'
        ]
    },
    'energy-homeostasis': {
        title: 'Altered energy homeostasis',
        description: 'Mitochondrial dysfunction and metabolic impairment leading to cellular energy crisis and oxidative stress',
        biomarkers: ['PARK7', 'SOD1', 'APOE', 'PGK1', 'ENO2', 'LDHA'],
        keyFeatures: [
            'Mitochondrial respiratory chain defects',
            'Oxidative stress and ROS accumulation',
            'Glucose metabolism dysregulation',
            'ATP production insufficiency'
        ]
    },
    'dna-rna-defects': {
        title: 'DNA and RNA defects',
        description: 'Genomic instability, DNA damage, and RNA processing abnormalities that compromise cellular integrity',
        biomarkers: ['TDP-43', 'FUS', 'C9orf72', 'ATXN3', 'PRNP', 'REST'],
        keyFeatures: [
            'DNA damage and repair defects',
            'RNA binding protein dysfunction',
            'Repeat expansion mutations',
            'Transcriptional dysregulation'
        ]
    },
    'inflammation': {
        title: 'Inflammation',
        description: 'Chronic neuroinflammation driven by microglial activation, astrogliosis, and cytokine release',
        biomarkers: ['IL-6', 'TNF', 'GFAP', 'IBA1', 'C1QA', 'TREM2'],
        keyFeatures: [
            'Microglial activation and proliferation',
            'Astrocyte reactivity and gliosis',
            'Pro-inflammatory cytokine release',
            'Blood-brain barrier dysfunction'
        ]
    },
    'cell-death': {
        title: 'Neuronal cell death',
        description: 'Progressive loss of neurons through apoptosis, necrosis, and other cell death mechanisms',
        biomarkers: ['CASP3', 'BAX', 'BCL2', 'CYCS', 'NFL', 'NSE'],
        keyFeatures: [
            'Apoptotic pathway activation',
            'Excitotoxicity and calcium overload',
            'Loss of trophic factor support',
            'Progressive neuronal degeneration'
        ]
    }
};

function setupNeuronDiagram() {
    const pathologyHotspots = document.querySelectorAll('.pathology-hotspot');
    const infoContent = document.getElementById('pathologyInfoContent');
    let selectedPathology = null;
    
    function showPathologyInfo(pathology, isPersistent = false) {
        const pathologyInfo = pathologyData[pathology];
        const infoPanel = document.getElementById('pathologyInfoPanel');
        
        if (!pathologyInfo) return;
        
        const content = `
            <h3>${pathologyInfo.title} ${isPersistent ? '<span class="selected-indicator">• Selected</span>' : ''}</h3>
            <p>${pathologyInfo.description}</p>
            <div class="biomarker-associations">
                <h4>Associated Biomarkers:</h4>
                <div class="association-list">
                    ${pathologyInfo.biomarkers.map(biomarker => 
                        `<span class="association-tag" onclick="searchForBiomarker('${biomarker}')">${biomarker}</span>`
                    ).join('')}
                </div>
                <h4 style="margin-top: 1rem;">Key Features:</h4>
                <ul style="margin-left: 1rem; color: #6b7280; font-size: 0.85rem;">
                    ${pathologyInfo.keyFeatures.map(feature => 
                        `<li style="margin-bottom: 0.25rem;">${feature}</li>`
                    ).join('')}
                </ul>
                ${isPersistent ? `
                    <div style="margin-top: 1rem; padding: 1rem; background: #f8fafc; border-radius: 6px; border-left: 4px solid #3b82f6;">
                        <p style="margin: 0; font-size: 0.9rem; color: #475569;"><strong>Clinical Relevance:</strong> This pathology is a key hallmark of neurodegeneration and can be assessed through multiple biomarkers in the NULISA™ CNS Disease Panel 120.</p>
                        <button onclick="clearPathologySelection()" style="margin-top: 0.5rem; padding: 0.5rem 1rem; background: #6b7280; color: white; border: none; border-radius: 4px; font-size: 0.8rem; cursor: pointer;">Clear Selection</button>
                    </div>
                ` : ''}
            </div>
        `;
        
        infoContent.innerHTML = content;
        infoPanel.classList.add('active');
    }
    
    // Make clearPathologySelection available globally
    window.clearPathologySelection = function() {
        selectedPathology = null;
        const infoPanel = document.getElementById('pathologyInfoPanel');
        
        // Remove visual selection from all hotspots
        pathologyHotspots.forEach(hotspot => {
            hotspot.classList.remove('selected');
        });
        
        // Hide the pathology info panel
        infoPanel.classList.remove('active');
        infoContent.innerHTML = ``;
        
        // Reset biomarkers table to show all biomarkers
        updateBiomarkersTable(biomarkersData);
        
        // Reset table heading
        const biomarkersSection = document.querySelector('.all-biomarkers h2');
        if (biomarkersSection) {
            biomarkersSection.innerHTML = 'Complete Biomarker List';
        }
        
        // Clear any search filters
        searchInput.value = '';
        categoryFilter.value = 'all';
    };
    
    pathologyHotspots.forEach(hotspot => {
        hotspot.addEventListener('mouseenter', function() {
            // Only show hover info if no pathology is currently selected
            if (selectedPathology === null) {
                const pathology = this.dataset.pathology;
                showPathologyInfo(pathology, false);
            }
        });
        
        hotspot.addEventListener('click', function() {
            const pathology = this.dataset.pathology;
            
            // Clear previous selection
            pathologyHotspots.forEach(h => h.classList.remove('selected'));
            
            // Set new selection
            selectedPathology = pathology;
            this.classList.add('selected');
            
            // Show persistent pathology info
            showPathologyInfo(pathology, true);
            
            // Filter biomarkers table to show only pathology-specific biomarkers
            filterBiomarkersByPathology(pathology);
            
            // Scroll to pathology info panel immediately
            document.querySelector('.pathology-info-panel').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
        
        hotspot.addEventListener('mouseleave', function() {
            // Only hide the panel if no pathology is selected
            if (selectedPathology === null) {
                const infoPanel = document.getElementById('pathologyInfoPanel');
                setTimeout(() => {
                    if (!hotspot.matches(':hover') && selectedPathology === null) {
                        infoPanel.classList.remove('active');
                        infoContent.innerHTML = ``;
                    }
                }, 500);
            }
        });
    });
}

function searchForBiomarker(biomarkerName) {
    // Set the search input to the biomarker name and trigger filtering
    searchInput.value = biomarkerName;
    filterBiomarkers();
    
    // Scroll to the biomarkers table
    document.querySelector('.all-biomarkers').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function filterBiomarkersByPathology(pathology) {
    const pathologyInfo = pathologyData[pathology];
    if (!pathologyInfo) return;
    
    // Filter biomarkers that are associated with this pathology
    const pathologyBiomarkers = biomarkersData.filter(biomarker => {
        // Check if biomarker name matches any in the pathology's biomarkers list
        return pathologyInfo.biomarkers.some(pathologyBiomarker => {
            // Handle cases where biomarker names might have variations (e.g., "pTau-217" vs "pTau-217")
            return biomarker.name.toLowerCase().includes(pathologyBiomarker.toLowerCase().replace(/[()]/g, '')) ||
                   pathologyBiomarker.toLowerCase().includes(biomarker.name.toLowerCase()) ||
                   biomarker.name === pathologyBiomarker;
        });
    });
    
    // Update the biomarkers table with filtered results
    updateBiomarkersTable(pathologyBiomarkers);
    
    // Update the table heading to show filtering status
    const biomarkersSection = document.querySelector('.all-biomarkers h2');
    if (biomarkersSection) {
        biomarkersSection.innerHTML = `
            Biomarkers for ${pathologyInfo.title} 
            <span style="font-size: 0.8rem; font-weight: 400; color: #6b7280;">(${pathologyBiomarkers.length} of ${biomarkersData.length} biomarkers)</span>
        `;
    }
    
    // Clear search input and category filter to avoid conflicts
    searchInput.value = '';
    categoryFilter.value = 'all';
}

// Add some additional CSS for modal content styling
const additionalStyles = `
<style>
.biomarker-detail {
    max-width: 100%;
}

.detail-section {
    margin-bottom: 2rem;
}

.detail-section h3 {
    font-size: 1.2rem;
    color: #1e293b;
    margin-bottom: 1rem;
    border-bottom: 2px solid #e2e8f0;
    padding-bottom: 0.5rem;
}

.detail-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}

.detail-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.detail-item label {
    font-weight: 600;
    color: #475569;
    font-size: 0.9rem;
}

.detail-item span {
    color: #1e293b;
}

.detail-item a {
    color: #3b82f6;
    text-decoration: none;
}

.detail-item a:hover {
    text-decoration: underline;
}

.therapeutic-yes {
    color: #059669;
    font-weight: 600;
}

.therapeutic-no {
    color: #dc2626;
    font-weight: 600;
}

.disease-tags-detail {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.disease-tag-large {
    background: #e0f2fe;
    color: #0c4a6e;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
    border: 1px solid #bae6fd;
}

.pathway-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.pathway-tag {
    background: #f3e8ff;
    color: #5b21b6;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
    border: 1px solid #ddd6fe;
}

.confidence-indicator {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem;
    border-radius: 8px;
    font-weight: 600;
}

.confidence-indicator.high {
    background: #dcfce7;
    color: #166534;
}

.confidence-indicator.medium {
    background: #fef3c7;
    color: #92400e;
}

.confidence-indicator.low {
    background: #fecaca;
    color: #991b1b;
}

.confidence-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
}

.confidence-indicator.high .confidence-dot {
    background: #16a34a;
}

.confidence-indicator.medium .confidence-dot {
    background: #ca8a04;
}

.confidence-indicator.low .confidence-dot {
    background: #dc2626;
}
</style>
`;

// Add the additional styles to the document head
document.head.insertAdjacentHTML('beforeend', additionalStyles);