import users from "../models/users.js";

export const getUsers = (req, res) => {
try{

    // an gamit inen kay pag check kon may sulod
    if(users.length === 0) {
        return res.status(404).json({ message: "No users found" });
     } 
    res.status(200).json(users);
   } catch (error) {
    res.status(500).json({ message: "Dre nagana nim backend"});
  }
};

export const getUsersById = (req, res) => {
try{
     const { id } = req.params;
    const users = users.find((u) => u.id === parseInt(id));

    // an gamit inen kay pag check kon may sulod
    if(!users) {
        return res.status(404).json({ message: "No users found" });
    }
      res.status(200).json(users);
   } catch (error) {
    res.status(500).json({ message: "Dre nagana nim backend"});
  }
};