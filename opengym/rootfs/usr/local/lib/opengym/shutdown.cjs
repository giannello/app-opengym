// Graceful shutdown for the upstream OpenGym API, which installs no signal
// handlers of its own: without this, S6 stops it with SIGTERM, the process is
// killed mid-request, and S6 reports the stop as "exited with code 256".
//
// Loaded by the S6 API service with `node --require`, before /app/server.js.
// It tracks the HTTP servers the API creates, so stopping the container drains
// in-flight requests and exits 0 instead of being killed.
'use strict';

const http = require('node:http');

// S6 gives services 3 s to stop. Keep the drain short enough to fit inside it.
const DRAIN_MS = 2000;

const servers = [];
const createServer = http.createServer;

http.createServer = function createTrackedServer(...args) {
  const server = createServer.apply(this, args);
  servers.push(server);
  return server;
};

let stopping = false;

function finish() {
  console.log('gym-api: server closed');
  process.exitCode = 0;
  // Exit a moment later so the log line reaches the pipe. The timer is
  // unref'd: it fires only if a timer in the API still holds the loop open.
  setTimeout(() => process.exit(0), 100).unref();
}

function stop(signal) {
  if (stopping) return;
  stopping = true;
  console.log(`gym-api: ${signal} received, closing the server`);

  if (servers.length === 0) return finish();

  const timer = setTimeout(() => {
    console.log('gym-api: drain timeout, dropping open connections');
    for (const server of servers) server.closeAllConnections?.();
    finish();
  }, DRAIN_MS);
  timer.unref();

  let remaining = servers.length;
  for (const server of servers) {
    server.close(() => {
      if (--remaining === 0) {
        clearTimeout(timer);
        finish();
      }
    });
    // Idle keep-alive sockets would otherwise hold close() open.
    server.closeIdleConnections?.();
  }
}

process.on('SIGTERM', () => stop('SIGTERM'));
process.on('SIGINT', () => stop('SIGINT'));
