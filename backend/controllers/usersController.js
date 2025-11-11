const getUsers = (req, res) => {
  res.status(200).json({ message: "App running on root directory" });
};

export { getUsers };
