function showPage(pageId) {
    const loader = document.getElementById('loader');
    const loaderBar = document.querySelector('.loader-bar');
    
    // Show Loader
    loader.style.display = 'flex';
    loaderBar.style.transition = 'none';
    loaderBar.style.width = '0%';
    
    // Animate Bar
    setTimeout(() => {
        loaderBar.style.transition = 'width 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        loaderBar.style.width = '100%';
    }, 50);

    // Switch Page after animation
    setTimeout(() => {
        const pages = document.querySelectorAll('.page');
        pages.forEach(p => p.classList.remove('active'));
        
        document.getElementById(pageId).classList.add('active');
        window.scrollTo(0, 0);
        
        loader.style.display = 'none';
    }, 800);
}

function searchProducts() {
    let input = document.getElementById('itemSearch').value.toUpperCase();
    let items = document.getElementsByClassName('item');
    for (let i = 0; i < items.length; i++) {
        let title = items[i].getElementsByTagName('h3')[0].innerText;
        items[i].style.display = title.toUpperCase().includes(input) ? "" : "none";
    }
}

function filterByCategory() {
    let selection = document.getElementById('categoryFilter').value;
    let items = document.getElementsByClassName('item');
    for (let i = 0; i < items.length; i++) {
        if (selection === 'all') {
            items[i].style.display = "";
        } else {
            items[i].style.display = items[i].classList.contains(selection) ? "" : "none";
        }
    }
}