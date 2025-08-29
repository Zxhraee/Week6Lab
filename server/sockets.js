//Use socket io server to listen for people and messages
function attachSockets(io) {
io.on('connection', (socket) => {
console.log('client connected:', socket.id);

socket.on('chatMessage', (text) => {
      const safeText =
        typeof text === 'string' ? text : JSON.stringify(text);
        //Message object
      const message = {
        id: socket.id.slice(0, 4),
        text: safeText,
        ts: Date.now(),
      };
      io.emit('chatMessage', message);
    });

//Disconnect user upon tab close
socket.on('disconnect', () => {
console.log('client disconnected:', socket.id);
});
});
}


module.exports = { attachSockets };
