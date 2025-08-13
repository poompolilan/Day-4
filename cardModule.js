export function createCard(name, role) {
    const card = document.createElement('div');
    card.className = 'profile-card';

    // Get initials from name
    const initials = name.split(' ')
        .map(part => part[0])
        .join('')
        .toUpperCase();

    card.innerHTML = `
        <div class="card-header">
            <div class="initials">${initials}</div>
        </div>
        <div class="card-body">
            <h3 class="card-name">${name}</h3>
            <p class="card-role">${role}</p>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    return card;
}

export function setupDeleteButton(card, callback) {
    const deleteBtn = card.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        card.style.transform = 'scale(0.9)';
        card.style.opacity = '0';
        setTimeout(() => {
            card.remove();
            if (callback) callback();
        }, 300);
    });
}