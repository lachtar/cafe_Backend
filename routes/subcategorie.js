const router = require("express").Router();
const controller = require("../controllers/subcategorieController");

// 📥 GET all subcategories
router.get("/", controller.getAll);

// ➕ Create subcategory
router.post("/", controller.create);

// ✏️ Update subcategory
router.put("/:id", controller.update);

// ❌ Delete subcategory
router.delete("/:id", controller.delete);

module.exports = router;