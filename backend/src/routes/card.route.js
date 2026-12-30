const { Router } = require("express");
const { getAllCards, getCard, createCard, editCard, deleteCard } = require("../controllers/card.controller");
const upload = require("../middlewares/multer.middleware");

const cardRouter = Router();

cardRouter.get("/", getAllCards);
cardRouter.get("/:id", getCard);
cardRouter.post("/", upload.single("photo"), createCard);
cardRouter.put("/:id", upload.single("photo"), editCard);
cardRouter.delete("/:id", deleteCard);

module.exports = cardRouter;