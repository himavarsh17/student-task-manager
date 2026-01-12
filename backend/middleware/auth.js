const jwt = require("jsonwebtoken");

module.exports = (req,res,next)=>{
  const token = req.headers.authorization?.split(" ")[1];
  if(!token) return res.sendStatus(401);

  try{
    req.userId = jwt.verify(token,process.env.JWT_SECRET).id;
    next();
  }catch{
    res.sendStatus(401);
  }
};
