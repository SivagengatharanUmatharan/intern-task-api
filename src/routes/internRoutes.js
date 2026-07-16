const express = require("express");
const {
  createIntern,
  getInterns,
  getInternById,
  updateIntern,
  deleteIntern,
  getInternTasks,
} = require("../controllers/internController");
const { validateObjectId } = require("../middleware/validateRequest");

const router = express.Router();

router.route("/").post(createIntern).get(getInterns);

router
  .route("/:id")
  .get(validateObjectId("id"), getInternById)
  .put(validateObjectId("id"), updateIntern)
  .delete(validateObjectId("id"), deleteIntern);

router.get("/:id/tasks", validateObjectId("id"), getInternTasks);

module.exports = router;
