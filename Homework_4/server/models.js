import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bio: { type: String, required: true },
});

const swipeSchema = new mongoose.Schema({
  profileId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Profile' },
  direction: { type: String, enum: ['left', 'right', 'up'], required: true },
  actionId: { type: String, required: true, unique: true },
}, { timestamps: true });

export const Profile = mongoose.model('Profile', profileSchema);
export const Swipe = mongoose.model('Swipe', swipeSchema);
