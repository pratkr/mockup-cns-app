# NULISAseq™ Panel Explorer - Alamar Biosciences

Interactive HTML mockups for Alamar Biosciences' comprehensive biomarker panel exploration platform.

## Overview

This mockup suite demonstrates an interactive web application that allows customers to explore and compare biomarker panels before purchase. The platform features a **Panel Navigator** for browsing the complete portfolio and detailed explorers for individual panels, starting with the **NULISAseq™ CNS Disease Panel 120**.

## Features

### Panel Navigator (`panel-navigator.html`) - **Main Entry Point**
- **Hero Dashboard**: Animated panel orbit visualization and key platform statistics
- **Therapeutic Area Selection**: 5 main therapeutic areas with interactive cards
  - Neurology (2 panels, 180+ biomarkers)
  - Cardiology (3 panels, 120+ biomarkers)  
  - Oncology (4 panels, 200+ biomarkers)
  - Immunology (2 panels, 150+ biomarkers)
  - Infectious Disease (1 panel, 80+ biomarkers)
- **Panel Portfolio Browser**: Complete panel catalog with filtering and sorting
- **Panel Comparison Tool**: Side-by-side comparison of selected panels
- **Featured Panel Spotlight**: Highlighted CNS Disease Panel 120 with animated biomarker constellation
- **Platform Overview**: Key technology advantages and capabilities

### CNS Panel Dashboard (`index.html`)
- **Panel Overview**: Statistics and key metrics for the 120+ biomarker panel
- **Pathology Categories**: 5 main categories with drill-down capability
  - Amyloid & Tau Pathologies
  - Synuclein & Synaptic
  - Vascular & Metabolism  
  - Neurodegeneration
  - Inflammation
- **Search & Filtering**: Advanced search and category-based filtering
- **Featured Biomarkers**: Highlighted biomarkers with detailed annotations
- **Complete Biomarker Table**: Sortable, searchable table of all biomarkers
- **Detailed Biomarker Modals**: Extended annotations including:
  - Molecular function
  - Biological processes
  - Disease involvement
  - Secretome location
  - Clinical relevance
  - Pathway involvement
  - Confidence levels

### Pathology Deep Dive (`pathology-detail.html`)
- **Category-Specific Views**: Detailed exploration by pathology type
- **Disease Association Networks**: Visual representation of biomarker-disease relationships
- **Biomarker Interaction Matrix**: Relationship mapping between biomarkers
- **Pathway Analysis**: Key biological pathways and their biomarkers
- **Clinical Context**: Real-world applications and evidence
- **Research Publications**: Key literature and evidence base

## Enhanced Annotations

Beyond the basic website annotations (Common Name, Gene, Full Gene Name, Protein Name, Category/Type, Uniprot ID), this mockup includes:

- **Molecular Function**: Detailed protein function descriptions
- **Biological Process**: Cellular and physiological processes involved
- **Disease Involvement**: Specific diseases and conditions associated
- **Secretome Location**: Where the biomarker can be detected (plasma, CSF, brain)
- **Clinical Relevance**: Diagnostic and therapeutic significance
- **Expression Levels**: Relative expression in disease states
- **Pathway Involvement**: Biological pathways and networks
- **Therapeutic Target Status**: Whether the biomarker is a druggable target
- **Confidence Level**: Validation status and reliability

## Sample Biomarkers Featured

- **pTau-217**: Tau pathology marker with highest AD diagnostic accuracy
- **GFAP**: Astrocyte activation and neuroinflammation indicator  
- **APOE**: Genetic risk factor and lipid metabolism regulator
- **NFL**: General neurodegeneration marker
- **IL-6**: Pro-inflammatory cytokine
- **SNCB (β-Synuclein)**: Synaptic function and Parkinson's disease marker
- **VEGF-A**: Angiogenesis and vascular health biomarker

## Technical Implementation

- **Pure HTML/CSS/JavaScript**: No frameworks required
- **Responsive Design**: Mobile and tablet compatible
- **Interactive Elements**: Modals, filters, search, and navigation
- **Professional Styling**: Medical/scientific aesthetic
- **Scalable Data Structure**: Easy to add more biomarkers and annotations

## Files Structure

```
panel-prism-mockups/
├── panel-navigator.html       # Main panel selection interface (START HERE)
├── index.html                 # CNS Disease Panel 120 dashboard
├── pathology-detail.html      # Pathology drill-down page
├── styles.css                 # Main stylesheet
├── navigator-styles.css       # Navigator-specific styles
├── pathology-styles.css       # Pathology-specific styles
├── script.js                  # Main JavaScript functionality
├── navigator-script.js        # Navigator functionality
├── pathology-script.js        # Pathology page functionality
└── README.md                  # This file
```

## Usage

### Getting Started
1. **Start with Panel Navigator**: Open `panel-navigator.html` in a web browser - this is the main entry point
2. **Explore Therapeutic Areas**: Click on different therapeutic area cards (Neurology, Cardiology, Oncology, etc.)
3. **Browse Available Panels**: View panels filtered by therapeutic area with sorting options
4. **Compare Panels**: Select multiple panels using checkboxes and click "Compare Selected"

### CNS Panel Deep Dive
1. **Access CNS Panel**: Click "Explore Panel" on the CNS Disease Panel 120 card or the spotlight section
2. **Navigate Biomarkers**: Use the search bar to find specific biomarkers (try "pTau-217", "GFAP", or "APOE")
3. **Category Exploration**: Click on pathology category cards to filter biomarkers
4. **Detailed Views**: Click "View Details" buttons to see extended biomarker annotations
5. **Pathology Analysis**: Visit the pathology detail pages for category-specific deep dives
6. **Advanced Filtering**: Use the advanced filters to narrow down biomarker selections

### Navigation Flow
- **Panel Navigator** → **CNS Panel Dashboard** → **Pathology Detail Pages**
- Use the "Back to Panel Navigator" button to return to the main selection interface

## Future Enhancements

The full application would include:
- Real-time data integration from Alamar's databases
- Interactive network visualizations using D3.js or similar
- Export functionality for selected biomarker panels
- Integration with ordering systems
- User account management and saved searches
- Comparison tools between different panels
- Literature integration with PubMed links
- Pathway visualization with interactive diagrams

## Customization

The mockup is designed to be easily customizable:
- Biomarker data is stored in structured JavaScript objects
- Styling uses CSS custom properties for easy theme changes
- Modular design allows for easy feature additions
- Responsive grid layouts adapt to different content amounts

This mockup provides a comprehensive foundation for Alamar Biosciences to develop their interactive biomarker exploration platform.