// API REST
const getUsers = async (req, res, next) => {
  try {
    res.status(200).json({
      message: "USERS GETTED",
    });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    res.status(201).json({
      message: "USER CREATED",
      data: req.body,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createUser, getUsers };
