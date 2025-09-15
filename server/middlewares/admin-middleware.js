const adminMiddleware = async (req, res, next) => {
  try {
    console.log("adminmiddleware", req.user);
    const adminRole = await req.user.isAdmin;
    if (!adminRole) {
      res.status(403).json({ message: "Access denied.User is not Admin" });
    }
    next();
  } catch (error) {
    next(error);
  }
};
module.exports = adminMiddleware;
