const admin = require("../config/firebase");

module.exports = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
    try {
      const decodedToken = await admin.auth().verifyIdToken(token);
      if (decodedToken) {
        next();
      }else{
        return res.status(401).json({ message: "Not authorized. Invalid Token" });
      }
    } catch (error) {
      return res.status(401).json({ message: "Not authorized. Invalid Token" });
    }
  }
  if (!token) {
    return res.status(401).json({ message: "Not authorized." });
  }
};
