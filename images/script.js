// Home Section Changing Text
const changeContent = document.querySelector('.changecontent');

const destinations = ['France', 'United Kingdom', 'Pakistan', 'Italy', 'India', 'United States'];
let currentDestinationIndex = 0;

function changeDestination() {
    changeContent.textContent = destinations[currentDestinationIndex];
    currentDestinationIndex = (currentDestinationIndex + 1) % destinations.length;
}

// Change destination every 3 seconds
setInterval(changeDestination, 3000);

// Initialize with the first destination
changeDestination();


// Optional: Smooth scrolling for internal links (Bootstrap's scrollspy handles this somewhat, but this is a fallback/enhancement)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Optional: Navbar shrink on scroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) { // Adjust this value as needed
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

// Add a new CSS rule for navbar-scrolled in style.css
/*

}
*/