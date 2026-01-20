const fs = require('fs').promises;
const path = require('path');

const usersPath = path.join(__dirname, '..', 'data', 'users.json');

async function getUsers() {
    try {
        const data = await fs.readFile(usersPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading users file:', error);
        throw error;
    }
}

module.exports = {
    getUsers
};