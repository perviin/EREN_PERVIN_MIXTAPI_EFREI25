const Profile = require("../models/Profile.model");

exports.getProfile = async (req, res, next) => {
  try {
    const profile = await Profile.findOne({
      userId: Number(req.params.userId),
    });
    if (!profile) {
      return res.status(404).json({ error: "Profil non trouvé" });
    }
    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
};

exports.createProfile = async (req, res, next) => {
  try {
    const { userId, preferences, history } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId est requis" });
    }

    const existing = await Profile.findOne({ userId });
    if (existing) {
      return res
        .status(409)
        .json({ error: "Profil déjà existant pour cet utilisateur" });
    }

    const profile = new Profile({
      userId,
      preferences: preferences || [],
      history: history || [],
    });

    await profile.save();
    res.status(201).json(profile);
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { preferences, history } = req.body;
    const userId = Number(req.params.userId);

    const profile = await Profile.findOne({ userId });
    if (!profile) {
      return res.status(404).json({ error: "Profil non trouvé" });
    }

    if (preferences !== undefined) {
      profile.preferences = preferences;
    }

    if (history !== undefined) {
      if (Array.isArray(history)) {
        profile.history = history;
      } else {
        profile.history.push(history);
      }
    }

    await profile.save();
    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
};

exports.deleteProfile = async (req, res, next) => {
  try {
    const result = await Profile.deleteOne({
      userId: Number(req.params.userId),
    });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Profil non trouvé" });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
