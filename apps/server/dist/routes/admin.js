"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_controller_1 = require("../controllers/admin.controller");
const router = (0, express_1.Router)();
// === Usuarios ===
router.get("/users", admin_controller_1.getAllUsers);
router.put("/users/:id/role", admin_controller_1.updateUserRole);
router.delete("/users/:id", admin_controller_1.deleteUser);
// === Propiedades ===
router.get("/properties", admin_controller_1.getAllProperties);
router.post("/properties", admin_controller_1.createProperty);
router.delete("/properties/:id", admin_controller_1.deleteProperty);
// === Ventas ===
router.get("/sales", admin_controller_1.getAllSales);
router.post("/sales", admin_controller_1.createSale);
exports.default = router;
