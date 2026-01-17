
// Simulated Backend with LocalStorage
const DELAY = 300; // Simulate network latency

const defaultData = {
    books: Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        title: `Book Title ${i + 1}`,
        author: `Author ${(i % 10) + 1}`,
        isbn: `978-3-16-148410-${i}`,
        status: i % 5 === 0 ? 'Borrowed' : 'Available',
        year: 2000 + (i % 23)
    })),
    members: Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        name: `Member Name ${i + 1}`,
        email: `member${i + 1}@example.com`,
        joinDate: `2023-0${(i % 9) + 1}-15`,
        type: i % 3 === 0 ? 'Student' : 'Public'
    })),
    loans: Array.from({ length: 15 }, (_, i) => ({
        id: i + 1,
        bookId: i + 1,
        memberId: (i % 20) + 1,
        issueDate: `2023-10-${(i % 28) + 1}`,
        dueDate: `2023-11-${(i % 28) + 1}`,
        status: i % 2 === 0 ? 'Active' : 'Returned'
    })),
    authors: Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        name: `Author Name ${i + 1}`,
        nationality: ['US', 'UK', 'FR', 'MA'][i % 4],
        birthYear: 1950 + i
    })),
    reservations: Array.from({ length: 8 }, (_, i) => ({
        id: i + 1,
        bookId: (i + 10),
        memberId: (i % 5) + 1,
        date: `2023-12-${i + 1}`,
        status: 'Pending'
    })),
    users: [
        { id: 1, name: 'Admin User', role: 'Admin', email: 'admin@lib.com' },
        { id: 2, name: 'Librarian 1', role: 'Staff', email: 'staff1@lib.com' }
    ]
};

// Initialize Data if empty
Object.keys(defaultData).forEach(key => {
    if (!localStorage.getItem(key)) {
        localStorage.setItem(key, JSON.stringify(defaultData[key]));
    }
});

function getData(entity) {
    return JSON.parse(localStorage.getItem(entity)) || [];
}

function saveData(entity, data) {
    localStorage.setItem(entity, JSON.stringify(data));
}

export const api = {
    async getAll(entity) {
        return new Promise(resolve => {
            setTimeout(() => resolve(getData(entity)), DELAY);
        });
    },

    async create(entity, item) {
        return new Promise(resolve => {
            setTimeout(() => {
                const data = getData(entity);
                const newItem = { ...item, id: Date.now() }; // Simple ID
                data.unshift(newItem); // Add to top
                saveData(entity, data);
                resolve(newItem);
            }, DELAY);
        });
    },

    async update(entity, id, updates) {
        return new Promise(resolve => {
            setTimeout(() => {
                const data = getData(entity);
                const index = data.findIndex(i => i.id == id);
                if (index !== -1) {
                    data[index] = { ...data[index], ...updates };
                    saveData(entity, data);
                    resolve(data[index]);
                } else {
                    resolve(null);
                }
            }, DELAY);
        });
    },

    async delete(entity, id) {
        return new Promise(resolve => {
            setTimeout(() => {
                const data = getData(entity);
                const newData = data.filter(i => i.id != id);
                saveData(entity, newData);
                resolve(true);
            }, DELAY);
        });
    }
};
