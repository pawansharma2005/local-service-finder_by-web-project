// Sample Local Service Providers Database
const serviceProviders = [
    { name: "Sharma Electricians", category: "Electrician", location: "Vijay Nagar", contact: "+91 98765 43210", experience: "5 Years" },
    { name: "Verma Plumbing Solutions", category: "Plumber", location: "Palasia", contact: "+91 98765 43211", experience: "8 Years" },
    { name: "Quick Fix Auto Mechanic", category: "Mechanic", location: "Bhawarkuan", contact: "+91 98765 43212", experience: "4 Years" },
    { name: "Apex Home Tutors", category: "Tutor", location: "Vijay Nagar", contact: "+91 98765 43213", experience: "3 Years" },
    { name: "Gupta Carpentry Works", category: "Carpenter", location: "Rajendra Nagar", contact: "+91 98765 43214", experience: "10 Years" },
    { name: "Sparkle Electrician & Wireman", category: "Electrician", location: "Sudama Nagar", contact: "+91 98765 43215", experience: "6 Years" },
    { name: "Elite Math & Science Classes", category: "Tutor", location: "Palasia", contact: "+91 98765 43216", experience: "7 Years" }
];

// Function to render all or filtered data
function displayServices(providers) {
    const grid = document.getElementById("servicesGrid");
    const noResults = document.getElementById("noResults");
    
    // Clear existing dynamic UI grid content
    grid.innerHTML = "";

    if (providers.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    // Loop through filtered providers data and create template markup UI
    providers.forEach(provider => {
        const card = document.createElement("div");
        card.className = "card";
        
        card.innerHTML = `
            <h4>${provider.name}</h4>
            <span class="category-tag">${provider.category}</span>
            <p><strong>📍 Location:</strong> ${provider.location}</p>
            <p><strong>⏳ Experience:</strong> ${provider.experience}</p>
            <p><strong>📞 Contact:</strong> ${provider.contact}</p>
            <a href="tel:${provider.contact}" class="contact-btn">Call Now</a>
        `;
        
        grid.appendChild(card);
    });
}

// Function to handle the search functionality
function searchServices() {
    const query = document.getElementById("searchInput").value.toLowerCase().trim();
    
    // Filtering based on User Input matching Category, Name or Location
    const filtered = serviceProviders.filter(provider => 
        provider.category.toLowerCase().includes(query) || 
        provider.name.toLowerCase().includes(query) ||
        provider.location.toLowerCase().includes(query)
    );
    
    displayServices(filtered);
}

// Event listener for pressing "Enter" in search box
document.getElementById("searchInput").addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        searchServices();
    }
});

// Initial display of all providers when page loads
window.onload = function() {
    displayServices(serviceProviders);
};