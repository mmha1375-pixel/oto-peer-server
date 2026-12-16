const { PeerServer } = require('peer');

const server = PeerServer({
  port: process.env.PORT || 9000,
  path: '/myapp',
  allow_discovery: true
});

console.log('Oto Mohammadreza server is running!');
