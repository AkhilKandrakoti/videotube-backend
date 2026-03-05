const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    maxlength: [50, "Name cannot exceed 50 characters"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters"],
    select: false, // never return password in queries
  },
  avatar: {
    type: String,
    default: "",
  },
  // User's saved data
  history: [
    {
      videoId:      { type: String },
      title:        { type: String },
      thumbnail:    { type: String },
      channelTitle: { type: String },
      channelId:    { type: String },
      watchedAt:    { type: Date, default: Date.now },
    }
  ],
  liked: [
    {
      videoId:      { type: String },
      title:        { type: String },
      thumbnail:    { type: String },
      channelTitle: { type: String },
      channelId:    { type: String },
      viewCount:    { type: String },
      likeCount:    { type: String },
      duration:     { type: String },
      publishedAt:  { type: String },
      likedAt:      { type: Date, default: Date.now },
    }
  ],
  watchLater: [
    {
      videoId:      { type: String },
      title:        { type: String },
      thumbnail:    { type: String },
      channelTitle: { type: String },
      channelId:    { type: String },
      viewCount:    { type: String },
      duration:     { type: String },
      publishedAt:  { type: String },
      savedAt:      { type: Date, default: Date.now },
    }
  ],
  subscriptions: [
    {
      channelId:   { type: String },
      channelName: { type: String },
      subscribedAt:{ type: Date, default: Date.now },
    }
  ],
  playlists: [
    {
      id:        { type: String },
      name:      { type: String },
      videos:    { type: Array, default: [] },
      createdAt: { type: Date, default: Date.now },
    }
  ],
}, {
  timestamps: true,
});

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Limit history to 100 items
userSchema.pre("save", function (next) {
  if (this.history.length > 100) {
    this.history = this.history.slice(0, 100);
  }
  next();
});

module.exports = mongoose.model("User", userSchema);
