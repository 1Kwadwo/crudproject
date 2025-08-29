// Book Management System - JavaScript
// Data Storage
let books = JSON.parse(localStorage.getItem('books')) || [];
let authors = JSON.parse(localStorage.getItem('authors')) || [];
let categories = JSON.parse(localStorage.getItem('categories')) || [];
let sales = JSON.parse(localStorage.getItem('sales')) || [];

// Initialize sample data
if (books.length === 0) {
    books = [
        { id: 1, title: "The Great Gatsby", authorId: 1, categoryId: 1, stock: 15, price: 12.99, description: "A classic American novel" },
        { id: 2, title: "To Kill a Mockingbird", authorId: 2, categoryId: 1, stock: 8, price: 14.99, description: "A powerful story of justice" },
        { id: 3, title: "1984", authorId: 3, categoryId: 2, stock: 22, price: 11.99, description: "A dystopian masterpiece" },
        { id: 4, title: "Pride and Prejudice", authorId: 4, categoryId: 1, stock: 12, price: 9.99, description: "A romantic classic" },
        { id: 5, title: "The Hobbit", authorId: 5, categoryId: 2, stock: 18, price: 15.99, description: "An epic fantasy adventure" },
        { id: 6, title: "The Catcher in the Rye", authorId: 6, categoryId: 1, stock: 5, price: 13.99, description: "A coming-of-age story" }
    ];
    localStorage.setItem('books', JSON.stringify(books));
}

if (authors.length === 0) {
    authors = [
        { id: 1, name: "F. Scott Fitzgerald", email: "fitzgerald@email.com", bio: "American novelist" },
        { id: 2, name: "Harper Lee", email: "harper@email.com", bio: "American novelist" },
        { id: 3, name: "George Orwell", email: "orwell@email.com", bio: "English novelist" },
        { id: 4, name: "Jane Austen", email: "austen@email.com", bio: "English novelist" },
        { id: 5, name: "J.R.R. Tolkien", email: "tolkien@email.com", bio: "English writer" },
        { id: 6, name: "J.D. Salinger", email: "salinger@email.com", bio: "American author" }
    ];
    localStorage.setItem('authors', JSON.stringify(authors));
}

if (categories.length === 0) {
    categories = [
        { id: 1, name: "Fiction", description: "Literary works of imagination" },
        { id: 2, name: "Fantasy", description: "Imaginative fiction with magical elements" },
        { id: 3, name: "Mystery", description: "Suspenseful detective stories" },
        { id: 4, name: "Romance", description: "Love stories and romantic fiction" },
        { id: 5, name: "Science Fiction", description: "Futuristic and speculative fiction" }
    ];
    localStorage.setItem('categories', JSON.stringify(categories));
}

if (sales.length === 0) {
    sales = [
        { id: 1, bookId: 1, quantity: 2, date: new Date().toISOString().split('T')[0], total: 25.98 },
        { id: 2, bookId: 3, quantity: 1, date: new Date().toISOString().split('T')[0], total: 11.99 }
    ];
    localStorage.setItem('sales', JSON.stringify(sales));
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupNavigation();
    setupSearchFunctionality();
    setupFormSubmissions();
    updateDashboard();
    renderAllTables();
});

function initializeApp() {
    document.getElementById('saleDate').value = new Date().toISOString().split('T')[0];
    populateDropdowns();
}

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(targetSection).classList.add('active');
        });
    });
}

function setupSearchFunctionality() {
    document.getElementById('bookSearch').addEventListener('input', function() {
        filterBooks(this.value);
    });
    document.getElementById('authorSearch').addEventListener('input', function() {
        filterAuthors(this.value);
    });
    document.getElementById('categorySearch').addEventListener('input', function() {
        filterCategories(this.value);
    });
    document.getElementById('saleSearch').addEventListener('input', function() {
        filterSales(this.value);
    });
}

function setupFormSubmissions() {
    document.getElementById('bookForm').addEventListener('submit', handleBookSubmit);
    document.getElementById('authorForm').addEventListener('submit', handleAuthorSubmit);
    document.getElementById('categoryForm').addEventListener('submit', handleCategorySubmit);
    document.getElementById('saleForm').addEventListener('submit', handleSaleSubmit);
}

// CRUD Operations
function handleBookSubmit(e) {
    e.preventDefault();
    const formData = {
        title: document.getElementById('bookTitle').value,
        authorId: parseInt(document.getElementById('bookAuthor').value),
        categoryId: parseInt(document.getElementById('bookCategory').value),
        stock: parseInt(document.getElementById('bookStock').value),
        price: parseFloat(document.getElementById('bookPrice').value),
        description: document.getElementById('bookDescription').value
    };
    
    const editId = document.getElementById('bookForm').getAttribute('data-edit-id');
    
    if (editId) {
        const bookIndex = books.findIndex(book => book.id === parseInt(editId));
        if (bookIndex !== -1) {
            books[bookIndex] = { ...books[bookIndex], ...formData };
            showMessage('Book updated successfully!', 'success');
        }
    } else {
        const newBook = {
            id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
            ...formData
        };
        books.push(newBook);
        showMessage('Book added successfully!', 'success');
    }
    
    localStorage.setItem('books', JSON.stringify(books));
    closeBookModal();
    renderBooksTable();
    updateDashboard();
}

function handleAuthorSubmit(e) {
    e.preventDefault();
    const formData = {
        name: document.getElementById('authorName').value,
        email: document.getElementById('authorEmail').value,
        bio: document.getElementById('authorBio').value
    };
    
    const editId = document.getElementById('authorForm').getAttribute('data-edit-id');
    
    if (editId) {
        const authorIndex = authors.findIndex(author => author.id === parseInt(editId));
        if (authorIndex !== -1) {
            authors[authorIndex] = { ...authors[authorIndex], ...formData };
            showMessage('Author updated successfully!', 'success');
        }
    } else {
        const newAuthor = {
            id: authors.length > 0 ? Math.max(...authors.map(a => a.id)) + 1 : 1,
            ...formData
        };
        authors.push(newAuthor);
        showMessage('Author added successfully!', 'success');
    }
    
    localStorage.setItem('authors', JSON.stringify(authors));
    closeAuthorModal();
    renderAuthorsTable();
    populateDropdowns();
    updateDashboard();
}

function handleCategorySubmit(e) {
    e.preventDefault();
    const formData = {
        name: document.getElementById('categoryName').value,
        description: document.getElementById('categoryDescription').value
    };
    
    const editId = document.getElementById('categoryForm').getAttribute('data-edit-id');
    
    if (editId) {
        const categoryIndex = categories.findIndex(category => category.id === parseInt(editId));
        if (categoryIndex !== -1) {
            categories[categoryIndex] = { ...categories[categoryIndex], ...formData };
            showMessage('Category updated successfully!', 'success');
        }
    } else {
        const newCategory = {
            id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
            ...formData
        };
        categories.push(newCategory);
        showMessage('Category added successfully!', 'success');
    }
    
    localStorage.setItem('categories', JSON.stringify(categories));
    closeCategoryModal();
    renderCategoriesTable();
    populateDropdowns();
    updateDashboard();
}

function handleSaleSubmit(e) {
    e.preventDefault();
    const bookId = parseInt(document.getElementById('saleBook').value);
    const quantity = parseInt(document.getElementById('saleQuantity').value);
    const date = document.getElementById('saleDate').value;
    
    const book = books.find(b => b.id === bookId);
    if (!book) {
        showMessage('Book not found!', 'error');
        return;
    }
    
    if (book.stock < quantity) {
        showMessage('Insufficient stock!', 'error');
        return;
    }
    
    const total = book.price * quantity;
    
    const newSale = {
        id: sales.length > 0 ? Math.max(...sales.map(s => s.id)) + 1 : 1,
        bookId,
        quantity,
        date,
        total
    };
    
    book.stock -= quantity;
    
    sales.push(newSale);
    localStorage.setItem('sales', JSON.stringify(sales));
    localStorage.setItem('books', JSON.stringify(books));
    
    closeSaleModal();
    renderSalesTable();
    updateDashboard();
    showMessage('Sale recorded successfully!', 'success');
}

// Edit and Delete Functions
function editBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (book) {
        document.getElementById('bookModalTitle').textContent = 'Edit Book';
        document.getElementById('bookTitle').value = book.title;
        document.getElementById('bookAuthor').value = book.authorId;
        document.getElementById('bookCategory').value = book.categoryId;
        document.getElementById('bookStock').value = book.stock;
        document.getElementById('bookPrice').value = book.price;
        document.getElementById('bookDescription').value = book.description;
        document.getElementById('bookForm').setAttribute('data-edit-id', book.id);
        openBookModal();
    }
}

function deleteBook(bookId) {
    if (confirm('Are you sure you want to delete this book?')) {
        books = books.filter(book => book.id !== bookId);
        localStorage.setItem('books', JSON.stringify(books));
        renderBooksTable();
        updateDashboard();
        showMessage('Book deleted successfully!', 'success');
    }
}

function editAuthor(authorId) {
    const author = authors.find(a => a.id === authorId);
    if (author) {
        document.getElementById('authorModalTitle').textContent = 'Edit Author';
        document.getElementById('authorName').value = author.name;
        document.getElementById('authorEmail').value = author.email;
        document.getElementById('authorBio').value = author.bio;
        document.getElementById('authorForm').setAttribute('data-edit-id', author.id);
        openAuthorModal();
    }
}

function deleteAuthor(authorId) {
    if (confirm('Are you sure you want to delete this author?')) {
        authors = authors.filter(author => author.id !== authorId);
        localStorage.setItem('authors', JSON.stringify(authors));
        renderAuthorsTable();
        populateDropdowns();
        updateDashboard();
        showMessage('Author deleted successfully!', 'success');
    }
}

function editCategory(categoryId) {
    const category = categories.find(c => c.id === categoryId);
    if (category) {
        document.getElementById('categoryModalTitle').textContent = 'Edit Category';
        document.getElementById('categoryName').value = category.name;
        document.getElementById('categoryDescription').value = category.description;
        document.getElementById('categoryForm').setAttribute('data-edit-id', category.id);
        openCategoryModal();
    }
}

function deleteCategory(categoryId) {
    if (confirm('Are you sure you want to delete this category?')) {
        categories = categories.filter(category => category.id !== categoryId);
        localStorage.setItem('categories', JSON.stringify(categories));
        renderCategoriesTable();
        populateDropdowns();
        updateDashboard();
        showMessage('Category deleted successfully!', 'success');
    }
}

function deleteSale(saleId) {
    if (confirm('Are you sure you want to delete this sale?')) {
        const sale = sales.find(s => s.id === saleId);
        if (sale) {
            const book = books.find(b => b.id === sale.bookId);
            if (book) {
                book.stock += sale.quantity;
                localStorage.setItem('books', JSON.stringify(books));
            }
        }
        
        sales = sales.filter(s => s.id !== saleId);
        localStorage.setItem('sales', JSON.stringify(sales));
        renderSalesTable();
        updateDashboard();
        showMessage('Sale deleted successfully!', 'success');
    }
}

// Modal Functions
function openBookModal() {
    document.getElementById('bookModal').style.display = 'block';
    document.getElementById('bookForm').removeAttribute('data-edit-id');
    document.getElementById('bookModalTitle').textContent = 'Add New Book';
    document.getElementById('bookForm').reset();
}

function closeBookModal() {
    document.getElementById('bookModal').style.display = 'none';
}

function openAuthorModal() {
    document.getElementById('authorModal').style.display = 'block';
    document.getElementById('authorForm').removeAttribute('data-edit-id');
    document.getElementById('authorModalTitle').textContent = 'Add New Author';
    document.getElementById('authorForm').reset();
}

function closeAuthorModal() {
    document.getElementById('authorModal').style.display = 'none';
}

function openCategoryModal() {
    document.getElementById('categoryModal').style.display = 'block';
    document.getElementById('categoryForm').removeAttribute('data-edit-id');
    document.getElementById('categoryModalTitle').textContent = 'Add New Category';
    document.getElementById('categoryForm').reset();
}

function closeCategoryModal() {
    document.getElementById('categoryModal').style.display = 'none';
}

function openSaleModal() {
    document.getElementById('saleModal').style.display = 'block';
    document.getElementById('saleForm').reset();
    document.getElementById('saleDate').value = new Date().toISOString().split('T')[0];
}

function closeSaleModal() {
    document.getElementById('saleModal').style.display = 'none';
}

// Close modals when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Table Rendering Functions
function renderAllTables() {
    renderBooksTable();
    renderAuthorsTable();
    renderCategoriesTable();
    renderSalesTable();
}

function renderBooksTable() {
    const tbody = document.getElementById('booksTableBody');
    tbody.innerHTML = '';
    
    books.forEach(book => {
        const author = authors.find(a => a.id === book.authorId);
        const category = categories.find(c => c.id === book.categoryId);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.title}</td>
            <td>${author ? author.name : 'Unknown'}</td>
            <td>${category ? category.name : 'Unknown'}</td>
            <td>${book.stock}</td>
            <td>$${book.price.toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editBook(${book.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteBook(${book.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function renderAuthorsTable() {
    const tbody = document.getElementById('authorsTableBody');
    tbody.innerHTML = '';
    
    authors.forEach(author => {
        const booksCount = books.filter(book => book.authorId === author.id).length;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${author.name}</td>
            <td>${author.email}</td>
            <td>${booksCount}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editAuthor(${author.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteAuthor(${author.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function renderCategoriesTable() {
    const tbody = document.getElementById('categoriesTableBody');
    tbody.innerHTML = '';
    
    categories.forEach(category => {
        const booksCount = books.filter(book => book.categoryId === category.id).length;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${category.name}</td>
            <td>${category.description}</td>
            <td>${booksCount}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editCategory(${category.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteCategory(${category.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function renderSalesTable() {
    const tbody = document.getElementById('salesTableBody');
    tbody.innerHTML = '';
    
    sales.forEach(sale => {
        const book = books.find(b => b.id === sale.bookId);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${sale.date}</td>
            <td>${book ? book.title : 'Unknown Book'}</td>
            <td>${sale.quantity}</td>
            <td>$${sale.total.toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-delete" onclick="deleteSale(${sale.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Search Functions
function filterBooks(searchTerm) {
    const filteredBooks = books.filter(book => {
        const author = authors.find(a => a.id === book.authorId);
        const category = categories.find(c => c.id === book.categoryId);
        return book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
               (author && author.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
               (category && category.name.toLowerCase().includes(searchTerm.toLowerCase()));
    });
    
    renderFilteredBooksTable(filteredBooks);
}

function renderFilteredBooksTable(filteredBooks) {
    const tbody = document.getElementById('booksTableBody');
    tbody.innerHTML = '';
    
    filteredBooks.forEach(book => {
        const author = authors.find(a => a.id === book.authorId);
        const category = categories.find(c => c.id === book.categoryId);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.title}</td>
            <td>${author ? author.name : 'Unknown'}</td>
            <td>${category ? category.name : 'Unknown'}</td>
            <td>${book.stock}</td>
            <td>$${book.price.toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editBook(${book.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteBook(${book.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filterAuthors(searchTerm) {
    const filteredAuthors = authors.filter(author => 
        author.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        author.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    renderFilteredAuthorsTable(filteredAuthors);
}

function renderFilteredAuthorsTable(filteredAuthors) {
    const tbody = document.getElementById('authorsTableBody');
    tbody.innerHTML = '';
    
    filteredAuthors.forEach(author => {
        const booksCount = books.filter(book => book.authorId === author.id).length;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${author.name}</td>
            <td>${author.email}</td>
            <td>${booksCount}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editAuthor(${author.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteAuthor(${author.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filterCategories(searchTerm) {
    const filteredCategories = categories.filter(category => 
        category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    renderFilteredCategoriesTable(filteredCategories);
}

function renderFilteredCategoriesTable(filteredCategories) {
    const tbody = document.getElementById('categoriesTableBody');
    tbody.innerHTML = '';
    
    filteredCategories.forEach(category => {
        const booksCount = books.filter(book => book.categoryId === category.id).length;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${category.name}</td>
            <td>${category.description}</td>
            <td>${booksCount}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editCategory(${category.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteCategory(${category.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filterSales(searchTerm) {
    const filteredSales = sales.filter(sale => {
        const book = books.find(b => b.id === sale.bookId);
        return sale.date.includes(searchTerm) ||
               (book && book.title.toLowerCase().includes(searchTerm.toLowerCase()));
    });
    
    renderFilteredSalesTable(filteredSales);
}

function renderFilteredSalesTable(filteredSales) {
    const tbody = document.getElementById('salesTableBody');
    tbody.innerHTML = '';
    
    filteredSales.forEach(sale => {
        const book = books.find(b => b.id === sale.bookId);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${sale.date}</td>
            <td>${book ? book.title : 'Unknown Book'}</td>
            <td>${sale.quantity}</td>
            <td>$${sale.total.toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-delete" onclick="deleteSale(${sale.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Dropdown Population Functions
function populateDropdowns() {
    populateAuthorDropdowns();
    populateCategoryDropdowns();
    populateBookDropdowns();
}

function populateAuthorDropdowns() {
    const bookAuthorSelect = document.getElementById('bookAuthor');
    bookAuthorSelect.innerHTML = '<option value="">Select Author</option>';
    
    authors.forEach(author => {
        const option = document.createElement('option');
        option.value = author.id;
        option.textContent = author.name;
        bookAuthorSelect.appendChild(option);
    });
}

function populateCategoryDropdowns() {
    const bookCategorySelect = document.getElementById('bookCategory');
    bookCategorySelect.innerHTML = '<option value="">Select Category</option>';
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        bookCategorySelect.appendChild(option);
    });
}

function populateBookDropdowns() {
    const saleBookSelect = document.getElementById('saleBook');
    saleBookSelect.innerHTML = '<option value="">Select Book</option>';
    
    books.forEach(book => {
        const option = document.createElement('option');
        option.value = book.id;
        option.textContent = `${book.title} (Stock: ${book.stock})`;
        saleBookSelect.appendChild(option);
    });
}

// Dashboard Update Functions
function updateDashboard() {
    updateMetrics();
    updateLowStockAlerts();
    updateOverdueReturns();
}

function updateMetrics() {
    document.getElementById('totalBooks').textContent = books.length;
    
    const lowStockBooks = books.filter(book => book.stock <= 5);
    document.getElementById('lowStockAlerts').textContent = lowStockBooks.length;
    
    const today = new Date().toISOString().split('T')[0];
    const todaySales = sales.filter(sale => sale.date === today);
    const todayTotal = todaySales.reduce((sum, sale) => sum + sale.total, 0);
    document.getElementById('todaySales').textContent = `$${todayTotal.toFixed(2)}`;
    
    document.getElementById('overdueReturns').textContent = '0';
}

function updateLowStockAlerts() {
    const lowStockList = document.getElementById('lowStockList');
    const lowStockBooks = books.filter(book => book.stock <= 5);
    
    if (lowStockBooks.length === 0) {
        lowStockList.innerHTML = '<p class="no-data">No low stock alerts</p>';
        return;
    }
    
    lowStockList.innerHTML = '';
    lowStockBooks.forEach(book => {
        const alertItem = document.createElement('div');
        alertItem.className = 'alert-item';
        alertItem.innerHTML = `
            <div class="alert-info">
                <h4>${book.title}</h4>
                <p>Stock: ${book.stock} (Min: 5)</p>
            </div>
            <button class="update-btn" onclick="editBook(${book.id})">Update</button>
        `;
        lowStockList.appendChild(alertItem);
    });
}

function updateOverdueReturns() {
    const overdueList = document.getElementById('overdueList');
    overdueList.innerHTML = '<p class="no-data">No overdue returns</p>';
}

// Utility Functions
function showMessage(message, type) {
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    const activeSection = document.querySelector('.section.active');
    activeSection.insertBefore(messageDiv, activeSection.firstChild);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Export functions for global access
window.openBookModal = openBookModal;
window.closeBookModal = closeBookModal;
window.openAuthorModal = openAuthorModal;
window.closeAuthorModal = closeAuthorModal;
window.openCategoryModal = openCategoryModal;
window.closeCategoryModal = closeCategoryModal;
window.openSaleModal = openSaleModal;
window.closeSaleModal = closeSaleModal;
window.editBook = editBook;
window.deleteBook = deleteBook;
window.editAuthor = editAuthor;
window.deleteAuthor = deleteAuthor;
window.editCategory = editCategory;
window.deleteCategory = deleteCategory;
window.deleteSale = deleteSale;
