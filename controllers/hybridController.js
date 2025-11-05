const Profile = require("../models/Profile.model");

// GET /api/user-full/:id
// combine données SQL (user) & NoSQL (profile)
exports.getUserFull = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);

    // récup de postegre
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    // récup de mongo
    const profile = await Profile.findOne({ userId });

    // combinaison de mongo et postegre
    res.status(200).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        created_at: user.created_at,
      },
      profile: profile
        ? {
            preferences: profile.preferences,
            history: profile.history,
            updatedAt: profile.updatedAt,
          }
        : null,
    });
  } catch (error) {
    next(error);
  }
};
