"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const settings_1 = require("./config/settings");
const users_routes_1 = __importDefault(require("./router/users.routes"));
const app = (0, express_1.default)();
app.use(users_routes_1.default);
app.listen(settings_1.PORT);
console.log('Server on port', settings_1.PORT);
//# sourceMappingURL=index.js.map