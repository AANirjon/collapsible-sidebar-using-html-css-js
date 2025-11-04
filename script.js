// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Get the sidebar and toggle button elements
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.getElementById('toggleBtn');

    // Function to toggle the sidebar
    function toggleSidebar() {
        // Toggle the 'collapsed' class on the sidebar
        sidebar.classList.toggle('collapsed');

        // Save the state to localStorage for persistence
        const isCollapsed = sidebar.classList.contains('collapsed');
        localStorage.setItem('sidebarCollapsed', isCollapsed);
    }

    // Add click event listener to the toggle button
    toggleBtn.addEventListener('click', toggleSidebar);

    // Check localStorage for saved state and apply it
    const savedState = localStorage.getItem('sidebarCollapsed');
    if (savedState === 'true') {
        sidebar.classList.add('collapsed');
    }

    // Handle mobile responsiveness
    function handleResize() {
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
        }
    }

    // Listen for window resize events
    window.addEventListener('resize', handleResize);

    // Initial check for mobile view
    handleResize();
});