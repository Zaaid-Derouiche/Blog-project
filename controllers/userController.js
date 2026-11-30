const { User } = require("../models");

// API REST
const getUsers = async (req, res, next) => {
  try {
    const users = await User.findAll();

    return res.status(200).json({
      message: "USERS GETTED",
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const userCreated = await User.create(req.body);
    res.status(201).json({
      message: "USER CREATED",
      data: userCreated,
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findOne({ where: { id: id } });
    if (!user) {
      res.status(404).json({
        message: "USER NOT FOUND",
      });
    }
    const { nom, prenom } = req.body;
    if (nom !== undefined) user.nom = nom;
    if (prenom !== undefined) user.prenom = prenom;
    await user.save();
    res.status(200).json({
      message: "USER UPDATED",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      res.status(404).json({ message: "User not Found" });
    }
    await user.destroy();
    res.status(200).json({
      message: "User deleted",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createUser, getUsers, updateUser, deleteUser };
