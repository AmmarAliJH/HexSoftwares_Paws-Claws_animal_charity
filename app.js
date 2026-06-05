//	Select DOM elements
const modalOverlay = document.getElementById('donation-modal');
const openModalButtons = document.querySelectorAll('.open-modal-trigger, #nav-donate-btn');
const closeModalButton = document.querySelector('.close-modal-btn');
const amountButtons = document.querySelectorAll('.amt-btn');
const checkoutTotalSpan = document.getElementById('checkout-total');
const checkoutForm = document.getElementById('modal-checkout-form');

//	Event loops to handle modal opening states
openModalButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        modalOverlay.classList.add('active');
    });
});

// Event handling to close modal windows
closeModalButton.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

// Closes modal automatically if user clicks anywhere outside the white modal content box boundary
window.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

//	Amount Array Management Tier Logic Selection
amountButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Drop the current active highlighting selector from the array list
        document.querySelector('.amt-btn.active').classList.remove('active');
        
        // Add active highlighting state to the newly clicked element
        button.classList.add('active');
        
        // Retrieve custom price data attributes values directly from HTML elements signatures
        const chosenAmount = button.getAttribute('data-amount');
        
        // Push configuration selection values text contents output tracking changes over display strings
        checkoutTotalSpan.innerText = `$${chosenAmount}`;
    });
});

//	Verification simulation interception processing execution
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const finalAmount = checkoutTotalSpan.innerText;
    alert(`Thank you for your incredible generosity! A donation receipt for ${finalAmount} has been sent to your email address.`);
    
    // Clear out forms inputs values and collapse the open window overlay element viewport container
    checkoutForm.reset();
    modalOverlay.classList.remove('active');
});