// Carousel Otomatis
let slideIdx = 0;
function playCarousel() {
    const slides = document.querySelectorAll('.slide');
    slides.forEach(s => s.classList.remove('active'));
    slideIdx = (slideIdx + 1) % slides.length;
    slides[slideIdx].classList.add('active');
}
setInterval(playCarousel, 5000);

// Reveal Scroll
window.addEventListener('scroll', () => {
    document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add('active');
        }
    });
});

// Keranjang
let cart = [];
function addToCart(name, price) {
    cart.push({ name, price });
    document.getElementById('cart-count').innerText = cart.length;
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price;
        return `<div style="display:flex; justify-content:space-between; margin-bottom:12px; border-bottom:1px solid #eee; padding-bottom:5px;">
            <span>${item.name}</span><span>Rp ${item.price.toLocaleString()}</span>
        </div>`;
    }).join('');
    document.getElementById('cart-total').innerText = "Rp " + total.toLocaleString();
}

function toggleCart() { document.getElementById('cart-sidebar').classList.toggle('active'); }
function closePopup(id) { document.getElementById(id).style.display = 'none'; }
function handleOrder(e) {
    e.preventDefault();
    document.getElementById('success-popup').style.display = 'flex';
    e.target.reset();
}