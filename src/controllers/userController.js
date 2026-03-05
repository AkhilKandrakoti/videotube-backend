const User = require("../models/User");

// ═══════════════════════════════════════════════════
// WATCH HISTORY
// ═══════════════════════════════════════════════════

// POST /api/user/history  — add a video to history
exports.addToHistory = async (req, res) => {
  try {
    const { videoId, title, thumbnail, channelTitle, channelId } = req.body;
    if (!videoId) return res.status(400).json({ success: false, message: "videoId required" });

    const user = await User.findById(req.user.id);

    // Remove existing entry with same videoId (move to top)
    user.history = user.history.filter(v => v.videoId !== videoId);

    // Add to front
    user.history.unshift({ videoId, title, thumbnail, channelTitle, channelId, watchedAt: new Date() });

    // Keep only last 100
    if (user.history.length > 100) user.history = user.history.slice(0, 100);

    await user.save();
    res.json({ success: true, history: user.history });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/user/history
exports.getHistory = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("history");
    res.json({ success: true, history: user.history });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/user/history/:videoId
exports.removeFromHistory = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.history = user.history.filter(v => v.videoId !== req.params.videoId);
    await user.save();
    res.json({ success: true, history: user.history });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/user/history  — clear all
exports.clearHistory = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { history: [] });
    res.json({ success: true, history: [] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ═══════════════════════════════════════════════════
// LIKED VIDEOS
// ═══════════════════════════════════════════════════

// POST /api/user/liked
exports.likeVideo = async (req, res) => {
  try {
    const { videoId, title, thumbnail, channelTitle, channelId, viewCount, likeCount, duration, publishedAt } = req.body;
    const user = await User.findById(req.user.id);

    const already = user.liked.find(v => v.videoId === videoId);
    if (already) {
      // Unlike
      user.liked = user.liked.filter(v => v.videoId !== videoId);
      await user.save();
      return res.json({ success: true, liked: false, likedVideos: user.liked });
    }

    user.liked.unshift({ videoId, title, thumbnail, channelTitle, channelId, viewCount, likeCount, duration, publishedAt });
    await user.save();
    res.json({ success: true, liked: true, likedVideos: user.liked });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/user/liked
exports.getLiked = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("liked");
    res.json({ success: true, liked: user.liked });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ═══════════════════════════════════════════════════
// WATCH LATER
// ═══════════════════════════════════════════════════

// POST /api/user/watchlater
exports.saveWatchLater = async (req, res) => {
  try {
    const { videoId, title, thumbnail, channelTitle, channelId, viewCount, duration, publishedAt } = req.body;
    const user = await User.findById(req.user.id);

    const already = user.watchLater.find(v => v.videoId === videoId);
    if (already) {
      user.watchLater = user.watchLater.filter(v => v.videoId !== videoId);
      await user.save();
      return res.json({ success: true, saved: false, watchLater: user.watchLater });
    }

    user.watchLater.unshift({ videoId, title, thumbnail, channelTitle, channelId, viewCount, duration, publishedAt });
    await user.save();
    res.json({ success: true, saved: true, watchLater: user.watchLater });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/user/watchlater
exports.getWatchLater = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("watchLater");
    res.json({ success: true, watchLater: user.watchLater });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ═══════════════════════════════════════════════════
// SUBSCRIPTIONS
// ═══════════════════════════════════════════════════

// POST /api/user/subscriptions
exports.toggleSubscription = async (req, res) => {
  try {
    const { channelId, channelName } = req.body;
    if (!channelId) return res.status(400).json({ success: false, message: "channelId required" });

    const user = await User.findById(req.user.id);
    const already = user.subscriptions.find(s => s.channelId === channelId);

    if (already) {
      user.subscriptions = user.subscriptions.filter(s => s.channelId !== channelId);
      await user.save();
      return res.json({ success: true, subscribed: false, subscriptions: user.subscriptions });
    }

    user.subscriptions.unshift({ channelId, channelName });
    await user.save();
    res.json({ success: true, subscribed: true, subscriptions: user.subscriptions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/user/subscriptions
exports.getSubscriptions = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("subscriptions");
    res.json({ success: true, subscriptions: user.subscriptions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ═══════════════════════════════════════════════════
// PLAYLISTS
// ═══════════════════════════════════════════════════

// GET /api/user/playlists
exports.getPlaylists = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("playlists");
    res.json({ success: true, playlists: user.playlists });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/user/playlists  — create playlist
exports.createPlaylist = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ success: false, message: "Playlist name required" });

    const playlist = {
      id: Date.now().toString(),
      name: name.trim(),
      videos: [],
      createdAt: new Date(),
    };

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $push: { playlists: { $each: [playlist], $position: 0 } } },
      { new: true }
    ).select("playlists");

    res.status(201).json({ success: true, playlists: user.playlists });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/user/playlists/:playlistId
exports.deletePlaylist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.playlists = user.playlists.filter(p => p.id !== req.params.playlistId);
    await user.save();
    res.json({ success: true, playlists: user.playlists });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/user/playlists/:playlistId/videos  — add/remove video
exports.toggleVideoInPlaylist = async (req, res) => {
  try {
    const { video } = req.body; // full video object
    const user = await User.findById(req.user.id);
    const pl = user.playlists.find(p => p.id === req.params.playlistId);

    if (!pl) return res.status(404).json({ success: false, message: "Playlist not found" });

    const vidId = video?.id?.videoId || video?.id;
    const already = pl.videos.find(v => (v?.id?.videoId || v?.id) === vidId);

    if (already) {
      pl.videos = pl.videos.filter(v => (v?.id?.videoId || v?.id) !== vidId);
    } else {
      pl.videos.unshift(video);
    }

    await user.save();
    res.json({ success: true, playlists: user.playlists });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ═══════════════════════════════════════════════════
// SYNC — bulk sync all user data at once (called on login)
// ═══════════════════════════════════════════════════
exports.syncUserData = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({
      success: true,
      data: {
        history:       user.history,
        liked:         user.liked,
        watchLater:    user.watchLater,
        subscriptions: user.subscriptions,
        playlists:     user.playlists,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
