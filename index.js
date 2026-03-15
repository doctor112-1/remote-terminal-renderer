import { io } from "socket.io-client";
import * as readline from 'node:readline';

readline.emitKeypressEvents(process.stdin);

const socket = io("https://url", {
  extraHeaders: {
    Authorization: "Basic " + btoa("user:password")
  }
})

process.stdin.setRawMode(true)

socket.emit("tty", {
  cols: process.cols,
  rows: process.rows
})

socket.on("data", (msg) => {
  process.stdout.write(msg)
})

process.stdin.on("data", (msg) => {
  socket.emit("data", msg)
})

process.stdin.on("keypress", (str, key) => {
  if (key.ctrl && key.name == "d") {
    process.exit()
  }
})
