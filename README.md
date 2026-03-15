# remote-terminal-renderer

take a node-pty websocket stream and render it in terminal

## use

create a .env file

```
URL="https://url"
USERNAME="username"
PASSWORD="password"
```

you only need username and password if there is a basic authentication prompt on the server

run `npm i` to install dependencies and `node index.js` to run
