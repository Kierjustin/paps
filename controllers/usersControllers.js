import users from "../models/user.js";

export const getUsers = (req, res) => {
try{

    // an gamit inen kay pag check kon may sulod
    if(users.length === 0) {
        return res.status(404).json({ message: "No users found" });
    }

} catch (error) {
    res.status(500).json({ message: "Dre nagana nim backend"});
  }
};