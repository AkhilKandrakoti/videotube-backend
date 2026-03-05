const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  addToHistory, getHistory, removeFromHistory, clearHistory,
  likeVideo, getLiked,
  saveWatchLater, getWatchLater,
  toggleSubscription, getSubscriptions,
  getPlaylists, createPlaylist, deletePlaylist, toggleVideoInPlaylist,
  syncUserData,
} = require("../controllers/userController");

// All routes require authentication
router.use(protect);

// Sync all data at once
router.get("/sync", syncUserData);

// History
router.get("/history", getHistory);
router.post("/history", addToHistory);
router.delete("/history", clearHistory);
router.delete("/history/:videoId", removeFromHistory);

// Liked
router.get("/liked", getLiked);
router.post("/liked", likeVideo);

// Watch Later
router.get("/watchlater", getWatchLater);
router.post("/watchlater", saveWatchLater);

// Subscriptions
router.get("/subscriptions", getSubscriptions);
router.post("/subscriptions", toggleSubscription);

// Playlists
router.get("/playlists", getPlaylists);
router.post("/playlists", createPlaylist);
router.delete("/playlists/:playlistId", deletePlaylist);
router.post("/playlists/:playlistId/videos", toggleVideoInPlaylist);

module.exports = router;
