const dotenv = require("dotenv");
const app = require("./src/app");
const cors = require("cors");

dotenv.config();
app.use(cors());
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://10.1.21.23:${PORT}`);
});
