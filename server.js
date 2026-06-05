const jsonServer = require('json-server');
const cors = require('cors');
const path = require('path');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

// Use default middlewares (logger, static, etc.) and enable CORS
server.use(middlewares);
server.use(cors());

// Rule to bind json-server to the port Render provides
const port = process.env.PORT || 3001;

server.use(router);
server.listen(port, () => {
    console.log(`JSON Server is running on port ${port}`);
});