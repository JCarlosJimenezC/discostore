import app from "./app.js";

const HOST = process.env.HOST ?? "localhost";
const PORT = process.env.PORT ?? 3000;

app.listen(PORT, HOST, () => {
  console.log(`Server at http://${HOST}:${PORT}/`);
});
