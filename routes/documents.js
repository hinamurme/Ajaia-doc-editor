const express = require("express");
const { requireAuth } = require("../middleware/auth");
const documentController = require("../controllers/documentController");

const router = express.Router();

router.use(requireAuth);

router.get("/", documentController.listDocuments);
router.post("/", documentController.createDocument);
router.get("/:id", documentController.getDocument);
router.patch("/:id", documentController.updateDocument);
router.delete("/:id", documentController.deleteDocument);
router.put("/:id/share", documentController.shareDocument);
router.delete("/:id/share/:userId", documentController.revokeShare);

module.exports = router;
