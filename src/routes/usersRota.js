const express = require("express");
const {
  listarUsuarios,
  listarUsuariosWithId,
  listarUsersWithUser,
  primeiropost,
  primeiroget,
} = require("../controller/listarUsers");

const router = express.Router();

router.get("/usuarios", listarUsuarios);
router.get("/usuarioId/:id", listarUsuariosWithId);
router.get("/usuario/:user", listarUsersWithUser);
router.get("/primeiroget", primeiroget);
router.post("/primeiropost", primeiropost);

module.exports = router;
