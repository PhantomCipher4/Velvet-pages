const books = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "fiction",
    cover: "https://picsum.photos/id/201/300/400",
    desc: "Between life and death there is a library, and within that library, the shelves go on forever."
  },
  {
    id: 2,
    title: "Dune Messiah",
    author: "Frank Herbert",
    genre: "sci-fi",
    cover: "https://picsum.photos/id/237/300/400",
    desc: "Paul Atreides has become the ruler of the known universe."
  },
  {
    id: 3,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "mystery",
    cover: "https://picsum.photos/id/180/300/400",
    desc: "Alicia Berenson refuses to speak after shooting her husband."
  },
  {
    id: 4,
    title: "It Ends With Us",
    author: "Colleen Hoover",
    genre: "romance",
    cover: "https://picsum.photos/id/1015/300/400",
    desc: "Sometimes the one who loves you is the one who hurts you the most."
  },
  {
    id: 5,
    title: "Project Hail Mary",
    author: "Andy Weir",
    genre: "sci-fi",
    cover: "https://picsum.photos/id/866/300/400",
    desc: "A lone astronaut must save the Earth from catastrophe."
  }
];

function renderBooks(filteredBooks) {
  const grid = document.getElementById('booksGrid');
  grid.innerHTML = '';

  filteredBooks.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
      <img src="${book.cover}" alt="${book.title}">
      <div class="book-info">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
      </div>
    `;
    card.onclick = () => showBookModal(book);
    grid.appendChild(card);
  });
}

function showBookModal(book) {
  document.getElementById('modalCover').src = book.cover;
  document.getElementById('modalTitle').textContent = book.title;
  document.getElementById('modalAuthor').textContent = book.author;
  document.getElementById('modalGenre').textContent = book.genre.toUpperCase();
  document.getElementById('modalDesc').textContent = book.desc;
  document.getElementById('bookModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('bookModal').style.display = 'none';
}

function filterCategory(category) {
  const buttons = document.querySelectorAll('.filters button');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  if (category === 'all') {
    renderBooks(books);
    buttons[0].classList.add('active');
  } else {
    const filtered = books.filter(b => b.genre === category);
    renderBooks(filtered);
    event.target.classList.add('active');
  }
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = books.filter(book => 
    book.title.toLowerCase().includes(term) || 
    book.author.toLowerCase().includes(term)
  );
  renderBooks(filtered);
});

function borrowBook() {
  alert("📖 Book borrowed successfully! Due in 14 days.");
  closeModal();
}

function readBook() {
  alert("📚 Opening book in reader mode... (Demo)");
  closeModal();
}

function showMyBooks() {
  alert("📚 My Books (Demo): You currently have 3 borrowed books.");
}

// Initialize
renderBooks(books);