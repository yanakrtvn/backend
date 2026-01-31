const http = require("http");
const usersModule = require("./src/modules/users");

const PORT = process.env.PORT || 3005;

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const params = url.searchParams;

  try {
    if (params.has("hello")) {
      const name = params.get("hello");

      if (name && name.trim()) {
        response.writeHead(200, {
          "Content-Type": "text/plain; charset=utf-8",
        });
        response.end(`Привет, ${name}.`);
      } else {
        response.writeHead(400, {
          "Content-Type": "text/plain; charset=utf-8",
        });
        response.end("Введите имя");
      }
      return;
    }

    if (params.has("users")) {
      const users = await usersModule.getUsers();

      response.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
      });
      response.end(JSON.stringify(users));
      return;
    }

    if (Array.from(params.keys()).length === 0) {
      response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Hello, World!");
      return;
    }

    response.writeHead(500);
    response.end();
  } catch (error) {
    response.writeHead(500);
    response.end();
  }
});

server.listen(PORT, "127.0.0.1", () => {});

module.exports = server;