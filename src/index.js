const http = require('http');
const usersModule = require('./modules/users'); // исправленный импорт

const PORT = process.env.PORT || 3003;

const server = http.createServer(async (request, response) => {
    const url = new URL(request.url, `http://${request.headers.host}`);
    const params = url.searchParams;
    
    try {
        // Если передан параметр hello
        if (params.has('hello')) {
            const name = params.get('hello');
            
            if (name && name.trim()) {
                response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
                response.end(`Hello, ${name}.`);
            } else {
                response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
                response.end('Enter a name');
            }
            return;
        }
        
        // Если передан параметр users
        if (params.has('users')) {
            const users = await usersModule.getUsers();
            
            response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            response.end(JSON.stringify(users));
            return;
        }
        
        // Если нет параметров
        if (Array.from(params.keys()).length === 0) {
            response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            response.end('Hello, World!');
            return;
        }
        
        // Любые другие параметры
        response.writeHead(500);
        response.end();
        
    } catch (error) {
        console.error('Server error:', error.message);
        response.writeHead(500);
        response.end();
    }
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
});