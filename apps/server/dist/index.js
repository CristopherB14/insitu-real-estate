"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const favoritos_1 = __importDefault(require("./routes/favoritos"));
const propiedades_1 = __importDefault(require("./routes/propiedades"));
const auth_1 = __importDefault(require("./routes/auth"));
const admin_1 = __importDefault(require("./routes/admin"));
const users_1 = __importDefault(require("./routes/users"));
const ventas_1 = __importDefault(require("./routes/ventas"));
const inmobiliarias_1 = __importDefault(require("./routes/inmobiliarias"));
const clients_1 = __importDefault(require("./routes/clients"));
const dotenv_1 = __importDefault(require("dotenv"));
const auth_2 = require("./middleware/auth");
dotenv_1.default.config();
const app = (0, express_1.default)();
// CORS y parseo de JSON
app.use((0, cors_1.default)({
    origin: "*", // o "*" para permitir todos
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));
app.use(express_1.default.json()); // ⚠️ Esto es fundamental para req.body
// Rutas
app.get("/", (req, res) => {
    res.json({ message: "API funcionando ✅" });
});
app.use("/ventas", auth_2.requireAuth, (0, auth_2.requireRole)("ADMIN"), ventas_1.default);
app.use("/favorites", auth_2.requireAuth, favoritos_1.default);
app.use("/properties", (0, auth_2.protectWrites)("ADMIN"), propiedades_1.default);
app.use("/auth", auth_1.default);
app.use("/admin", auth_2.requireAuth, (0, auth_2.requireRole)("ADMIN"), admin_1.default);
app.use("/users", auth_2.requireAuth, (0, auth_2.requireRole)("ADMIN"), users_1.default);
app.use("/inmobiliarias", (0, auth_2.protectWrites)("ADMIN"), inmobiliarias_1.default);
app.use("/clients", auth_2.requireAuth, (0, auth_2.requireRole)("ADMIN"), clients_1.default);
// Iniciar servidor
const PORT = process.env.PORT || 5127;
app.listen(PORT, () => console.log("Server running on port", PORT));
