document.getElementById('add-btn').onclick = function() {
    const input = document.getElementById('todo-input');
    const text = input.value.trim();
    if (text) {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.onclick = function() {
            // Randomly swipe left or right
            const direction = Math.random() > 0.5 ? 'swipe-left' : 'swipe-right';
            li.classList.add(direction);
            // Remove after animation
            li.addEventListener('animationend', function() {
                li.remove();
            });
        };
        li.appendChild(removeBtn);
        document.getElementById('todo-list').appendChild(li);
        input.value = '';
    }
};

// Add task on Enter key press
document.getElementById('todo-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('add-btn').click();
    }
});

// Motivational quotes array
const quotes = [
    "Believe you can and you're halfway there.",
    "Success is not for the lazy.",
    "Dream big and dare to fail.",
    "Every day is a second chance.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Stay positive, work hard, make it happen."
];

// Show quote in sidebar
const quoteSection = document.getElementById('quote-section');
function showQuoteSidebar() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteSection.textContent = quote;
    quoteSection.style.background = [
        "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
        "linear-gradient(135deg, #f857a6 0%, #ff5858 100%)",
        "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
        "linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)",
        "linear-gradient(135deg, #56ccf2 0%, #2f80ed 100%)"
    ][Math.floor(Math.random() * 5)];
    quoteSection.classList.remove('quoteFadeIn');
    void quoteSection.offsetWidth; // trigger reflow for animation
    quoteSection.classList.add('quoteFadeIn');
}
showQuoteSidebar();
setInterval(showQuoteSidebar, 10000);

const gradients = [
    "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
    "linear-gradient(135deg, #f857a6 0%, #ff5858 100%)",
    "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
    "linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)",
    "linear-gradient(135deg, #56ccf2 0%, #2f80ed 100%)"
];

function showQuote() {
    const quotePopup = document.getElementById('quote-popup');
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quotePopup.querySelector('.quote-text').textContent = randomQuote;
    quotePopup.style.background = gradients[Math.floor(Math.random() * gradients.length)];
    quotePopup.classList.add('bounce-in');
    setTimeout(() => {
        quotePopup.classList.remove('bounce-in');
        quotePopup.classList.add('fade-out');
        setTimeout(() => {
            quotePopup.style.display = 'none';
            quotePopup.classList.remove('fade-out');
        }, 900);
    }, 2500);
}

// Show a quote every 10 seconds
setInterval(showQuote, 10000);
