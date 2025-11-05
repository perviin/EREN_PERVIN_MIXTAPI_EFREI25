exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.findAll();
    res.status(200).json({ total: users.length, data: users });
  } catch (error) {
    next(error);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(Number(req.params.id));
    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

exports.createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "name et email sont requis" });
    }

    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ error: "Cet email existe déjà" });
    }
    next(error);
  }
};

// màj user
exports.updateUser = async (req, res, next) => {
  try {
    const updated = await User.update(Number(req.params.id), req.body);
    if (!updated) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

// supp user
exports.deleteUser = async (req, res, next) => {
  try {
    const deleted = await User.delete(Number(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
