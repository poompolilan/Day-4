import { createCard, setupDeleteButton } from './cardModule.js';
import { add, multiply } from './mathUtils.js';
import greet from './mathUtils.js';

// Call the default export
greet();

// Using the math utilities
console.log("Math Utilities:");
console.log("5 + 3 =", add(5, 3));
console.log("5 × 3 =", multiply(5, 3));

document.addEventListener('DOMContentLoaded', () => {
    const createCardBtn = document.getElementById('createCardBtn');
    const cardsContainer = document.getElementById('cardsContainer');
    const cardCountElement = document.getElementById('cardCount');

    function updateCardCount() {
        cardCountElement.textContent = cardsContainer.children.length;
    }

    createCardBtn.addEventListener('click', () => {
        const name = prompt('Enter the profile name:');
        if (!name) return;

        const role = prompt('Enter the profile role:');
        if (!role) return;

        const card = createCard(name, role);
        setupDeleteButton(card, updateCardCount);
        cardsContainer.appendChild(card);
        updateCardCount();
    });

    // Initialize card count
    updateCardCount();
});