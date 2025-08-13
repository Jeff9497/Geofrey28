// Projects module for additional project-related functionality
// This file can be extended with more complex project features

class ProjectManager {
    constructor() {
        this.projects = [];
        this.init();
    }

    init() {
        // Initialize project-specific functionality
        this.setupProjectFilters();
        this.setupProjectSearch();
    }

    setupProjectFilters() {
        // Add project filtering functionality
        // This can be extended to filter by technology, type, etc.
    }

    setupProjectSearch() {
        // Add project search functionality
        // This can be extended to search through project descriptions
    }

    // Method to add more detailed project interactions
    showProjectDetails(projectId) {
        // Show detailed project information in a modal or expanded view
        console.log(`Showing details for project: ${projectId}`);
    }

    // Method to handle project card interactions
    handleProjectClick(projectElement) {
        // Add click handlers for project cards
        const link = projectElement.querySelector('.project-link');
        if (link) {
            window.open(link.href, '_blank');
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ProjectManager();
});

// Export for use in other modules
window.ProjectManager = ProjectManager;
