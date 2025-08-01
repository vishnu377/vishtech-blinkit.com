document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add a little "pop" effect
            button.classList.add('btn-success');
            button.textContent = 'Added!';

            setTimeout(() => {
                button.classList.remove('btn-success');
                button.textContent = 'Add to Cart';
            }, 1000);
        });
    });
});