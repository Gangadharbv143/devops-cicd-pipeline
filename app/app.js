const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/health') {
        res.write('OK');
        res.end();
    } else {
        res.write('Hello DevOps Project 🚀');
        res.end();
    }
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
