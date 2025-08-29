const express = require('express');
const cors = require('cors');
const http = require('http');
const { attachSockets } = require('./sockets');
const { listen } = require('./listen');

//Create express app and connect to angular app
const app = express();
app.use(cors({ origin: 'http://localhost:4200' }));

//Build HTTP server
const server = http.createServer(app);

//Start Socket.io
const io = require('socket.io')(server, {
cors: {
origin: 'http://localhost:4200',
methods: ['GET', 'POST']
}
});


//Run functions from socket.js
attachSockets(io);
listen(server, 3000);


module.exports = { app, server, io };
