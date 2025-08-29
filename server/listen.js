// Start HTTP sever and listen on specified port
function listen(server, port = 3000) {
server.listen(port, () => {
console.log(`Node server listening on http://localhost:${port}`);
});
}

module.exports = { listen };
