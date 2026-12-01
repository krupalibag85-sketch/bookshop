const books = [
  {
    id: "midnight-library",
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    price: 499,
    badge: "Reader fave",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
    imageAlt: "A warmly lit stack of books",
  },
  {
    id: "educated",
    title: "Educated",
    author: "Tara Westover",
    category: "Non-fiction",
    price: 549,
    badge: "A true story",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=700&q=85",
    imageAlt: "A book open beside a cup of coffee",
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-growth",
    price: 599,
    badge: "Little big ideas",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Colorful books arranged on a shelf",
  },
  {
    id: "milk-and-honey",
    title: "Milk and Honey",
    author: "Rupi Kaur",
    category: "Poetry",
    price: 399,
    badge: "Words to keep",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    imageAlt: "A book resting in soft, natural light",
  },
  {
    id: "alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    price: 350,
    badge: "A timeless tale",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=85",
    imageAlt: "A reader enjoying a book by a window",
  },
  {
    id: "designing-life",
    title: "Designing Your Life",
    author: "Bill Burnett & Dave Evans",
    category: "Self-growth",
    price: 650,
    badge: "Fresh perspective",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
    imageAlt: "A thoughtfully curated book collection",
  },
  {
    id: "little-prince",
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    category: "Fiction",
    price: 299,
    badge: "For every age",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=700&q=85&sat=-35",
    imageAlt: "An open book with a quiet, dreamy feel",
  },
  {
    id: "devotions",
    title: "Devotions",
    author: "Mary Oliver",
    category: "Poetry",
    price: 475,
    badge: "A quiet favorite",
    image: "https://images.unsplash.com/photo-1476275466078-4007374ef06e?auto=format&fit=crop&w=700&q=85",
    imageAlt: "A book surrounded by the calm of nature",
  },
];

const bookGrid = document.querySelector("#book-grid");
const categoryList = document.querySelector("#category-list");
const searchInput = document.querySelector("#search-input");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const bagItemCount = document.querySelector("#bag-item-count");
const cartTotal = document.querySelector("#cart-total");
const resultCount = document.querySelector("#result-count");
const emptyResults = document.querySelector("#empty-results");
const checkoutButton = document.querySelector("#checkout-button");
const checkoutMessage = document.querySelector("#checkout-message");

const cart = new Map();
let activeCategory = "All";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

function getVisibleBooks() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase();

  return books.filter((book) => {
    const matchesCategory = activeCategory === "All" || book.category === activeCategory;
    const matchesSearch = `${book.title} ${book.author} ${book.category}`
      .toLocaleLowerCase()
      .includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
}

function renderBooks() {
  const visibleBooks = getVisibleBooks();
  bookGrid.innerHTML = visibleBooks
    .map((book) => {
      const inCart = cart.has(book.id);
      return `
        <article class="book-card">
          <div class="book-image-wrap">
            <img class="book-cover" src="${book.image}" alt="${book.imageAlt}" loading="lazy" />
            <span class="book-badge">${book.badge}</span>
          </div>
          <div class="book-info">
            <span class="book-category">${book.category}</span>
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">by ${book.author}</p>
            <div class="book-bottom">
              <span class="book-price">${formatPrice(book.price)}</span>
              <button class="add-button${inCart ? " added" : ""}" type="button" data-add="${book.id}" aria-label="${inCart ? "Add another" : "Add"} ${book.title} to bag">
                ${
                  inCart
                    ? '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8 3.2 3.2L13 4.5" /></svg> Added'
                    : '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3v10M3 8h10" /></svg> Add to bag'
                }
              </button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  resultCount.textContent = `${visibleBooks.length} ${visibleBooks.length === 1 ? "book" : "books"}`;
  emptyResults.hidden = visibleBooks.length > 0;
}

function renderCart() {
  const cartEntries = [...cart.entries()]
    .map(([id, quantity]) => ({ book: books.find((book) => book.id === id), quantity }))
    .filter((entry) => entry.book);
  const itemCount = cartEntries.reduce((count, entry) => count + entry.quantity, 0);
  const total = cartEntries.reduce((sum, entry) => sum + entry.book.price * entry.quantity, 0);

  cartCount.textContent = itemCount;
  bagItemCount.textContent = `(${itemCount})`;
  cartTotal.textContent = formatPrice(total);
  checkoutButton.disabled = itemCount === 0;

  if (cartEntries.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <span class="empty-bag" aria-hidden="true">✳</span>
        <p>Your next favorite is waiting.</p>
        <span>Add a book and it’ll show up here.</span>
      </div>`;
    return;
  }

  cartItems.innerHTML = cartEntries
    .map(
      ({ book, quantity }) => `
        <article class="cart-item">
          <img class="cart-item-image" src="${book.image}" alt="" />
          <div class="cart-item-details">
            <h3 class="cart-item-title">${book.title}</h3>
            <p class="cart-item-author">${book.author}</p>
            <div class="quantity-controls" aria-label="Quantity for ${book.title}">
              <button type="button" data-quantity="${book.id}" data-change="-1" aria-label="Remove one ${book.title}">−</button>
              <span class="quantity-value">${quantity}</span>
              <button type="button" data-quantity="${book.id}" data-change="1" aria-label="Add one ${book.title}">+</button>
            </div>
          </div>
          <span class="cart-item-price">${formatPrice(book.price * quantity)}</span>
        </article>`,
    )
    .join("");
}

function updateCart(id, change) {
  const nextQuantity = (cart.get(id) || 0) + change;
  if (nextQuantity > 0) {
    cart.set(id, nextQuantity);
  } else {
    cart.delete(id);
  }
  checkoutMessage.textContent = "";
  renderCart();
  renderBooks();
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  categoryList.querySelector(".active")?.classList.remove("active");
  button.classList.add("active");
  renderBooks();
});

searchInput.addEventListener("input", renderBooks);

bookGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  updateCart(button.dataset.add, 1);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quantity]");
  if (!button) return;
  updateCart(button.dataset.quantity, Number(button.dataset.change));
});

checkoutButton.addEventListener("click", () => {
  checkoutMessage.textContent = "Your little library is coming together. Checkout is coming soon!";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderBooks();
renderCart();
