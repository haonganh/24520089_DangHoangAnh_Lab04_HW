const { Schema, model } = require('mongoose');

const swipeSchema = new Schema({
  cardId: { type: String, required: true },
  direction: { type: String, enum: ['left', 'right'], required: true },
}, { _id: false });

const deckProgressSchema = new Schema({
  sessionId: { type: String, required: true, unique: true },
  queue: { type: [{ type: String, required: true }], required: true },
  undoStack: { type: [swipeSchema], required: true },
}, { timestamps: true });

module.exports = model('DeckProgress', deckProgressSchema);
