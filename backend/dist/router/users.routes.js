"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get('/users', (req, res) => {
    res.send('Hola usuario');
});
exports.default = router;
//# sourceMappingURL=users.routes.js.map