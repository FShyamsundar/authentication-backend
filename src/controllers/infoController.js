export const getInfo = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "User information retrieved successfully",
    data: {
      user: {
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        gender: req.user.gender,
        createdAt: req.user.createdAt,
        updatedAt: req.user.updatedAt
      }
    }
  });
};

