import { io } from "socket.io-client";
import * as readline from 'node:readline';
import 'dotenv/config'

let socket;

if (process.env.URL == undefined) {
  console.log("specify url in .env")
  process.exit()
}

readline.emitKeypressEvents(process.stdin);

if (process.env.USERNAME == undefined) {
  socket = io(process.env.URL)
} else {
  socket = io(process.env.URL, {
    extraHeaders: {
      Authorization: "Basic " + btoa(process.env.USERNAME + ":" + process.env.PASSWORD)
    }
  })
}

process.stdin.setRawMode(true)

socket.emit("tty", {
  cols: process.stdout.columns,
  rows: process.stdout.rows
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
