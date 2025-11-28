const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();

// HTTP サーバーを作る
const server = http.createServer(app);

// WSS サーバー
const wss = new WebSocket.Server({ server });

wss.on('connection', ws => {
  console.log('Client connected');

  ws.on('message', message => {
    console.log('Received:', message);
    // 全クライアントにブロードキャスト
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });

  ws.send('Welcome to Render WSS server!');
});

// Render は PORT 環境変数を提供
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
