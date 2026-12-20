const toggleBtn = document.querySelector('.toggle_btn');
const toggleBtnIcon = document.querySelector('.toggle_btn i');
const dropDownMenu = document.querySelector('.dropdown_menu');
const actionBtn = document.querySelector('.action_btn');
const searchBox = document.querySelector('.search_box');
const searchInput = document.querySelector('.search_box input');
const closeSearchBtn = document.querySelector('.close_search');
const dropdownActionBtn = document.querySelector('.dropdown_menu .action_btn');  


toggleBtn.onclick = function () {
    dropDownMenu.classList.toggle('open');
    const isOpen = dropDownMenu.classList.contains('open');
    
    toggleBtnIcon.classList = isOpen
    ? 'fa-solid fa-xmark' 
    : 'fa-solid fa-bars'; 
}


actionBtn.onclick = function(event) {
    event.preventDefault();  
    searchBox.classList.add('active'); 
    searchInput.focus();  
}


closeSearchBtn.onclick = function() {
    searchBox.classList.remove('active'); 
}


if (dropdownActionBtn) {
    dropdownActionBtn.onclick = function(event) {
        event.preventDefault();  
        searchBox.classList.add('active'); 
        searchInput.focus();  
    }
}


const searchBtn = document.querySelector('.search_btn');
const searchResults = document.createElement('ul');
searchResults.className = 'search_results';
searchBox.appendChild(searchResults);

const sitePages = [
    { url: 'index.html', title: 'Ana Sayfa' },
    { url: 'about.html', title: 'Hakkımızda' },
    { url: 'blog.html', title: 'Blog' },
    { url: 'contact.html', title: 'İletişim' },
];

function normalizeText(text) {
    return text.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/\s+/g, ' ');
}

function showSearchMessage(message) {
    searchResults.innerHTML = '';
    const item = document.createElement('li');
    item.textContent = message;
    searchResults.appendChild(item);
}

function showSearchResults(pages) {
    searchResults.innerHTML = '';
    pages.forEach(page => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = page.url;
        link.textContent = page.title;
        item.appendChild(link);
        searchResults.appendChild(item);
    });
}

async function runSearch() {
    const query = normalizeText(searchInput.value.trim());
    if (!query) {
        searchResults.innerHTML = '';
        searchInput.focus();
        return;
    }

    showSearchMessage('Aranıyor...');
    try {
        const pageTexts = await Promise.all(sitePages.map(async page => {
            const response = await fetch(page.url);
            if (!response.ok) throw new Error(response.status);
            const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
            const main = doc.querySelector('main');
            return normalizeText(page.title + ' ' + (main ? main.textContent : ''));
        }));
        const matches = sitePages.filter((page, i) => pageTexts[i].includes(query));
        if (matches.length) {
            showSearchResults(matches);
        } else {
            showSearchMessage('Sonuç bulunamadı.');
        }
    } catch (error) {
        console.error("Search failed:", error);
        showSearchMessage('Arama şu anda kullanılamıyor.');
    }
}

searchBtn.onclick = runSearch;

searchInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        runSearch();
    }
});

closeSearchBtn.addEventListener('click', function() {
    searchResults.innerHTML = '';
});
