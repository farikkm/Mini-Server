const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

/*  
  1. Show index.html or any other files.
  2. Check file's extension so we can send correct response head
  3. End the response with sending body as a content of readen file.
*/

const server = http.createServer((req, res) => {
  const filePath = path.join(
    __dirname,
    req.url === "/" ? "home.html" : req.url
  );

  const fileExt = path.extname(filePath);

  const MIMETypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".png": "text/png",
  };

  const contentType = MIMETypes[fileExt] || "application/octet-stream";

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "content-type": "text/html" });
        const page404 = fs.readFileSync(path.join(__dirname, "404.html"));
        res.end(page404, "utf-8", () => {
          console.log("Response is finished with error");
        });
      }
    } else {
      res.writeHead(200, { "content-type": contentType });
      res.end(content, "utf-8", () => {
        console.log("Response is finished");
      });
    }
  });
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
