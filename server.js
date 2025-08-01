const http = require("http");
const fs = require("fs");
// const path = require("path");

const PORT = 3000;

const server = http.createServer((req, res) => {
  let filePath = null;

  switch (req.url) {
    case "/":
      filePath = __dirname + "/home.html";
      break;
    case "/about":
      filePath = __dirname + "/about.html";
      break;
    case "/contact":
      filePath = __dirname + "/contact.html";
      break;
    default:
      filePath = __dirname + "/404.html";
      break;
  }

  if (!filePath) return;
  const fileBuff = fs.readFileSync(filePath);
  const fileStr = fileBuff.toString();

  res.write(fileStr);
  res.end();
});

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
