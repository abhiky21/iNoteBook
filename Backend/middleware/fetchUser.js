var jwt = require('jsonwebtoken');
const JWT_SECRET = "ABHIShssdjsj"

const fetchUser = (req, res, next) => {
    //Get user from the jwt token and id to req object
    const token = req.header("auth-token");
    if(!token) {
        res.status(401).send({error: "Please authenticate using a valid email id"})
    }
   try {
     const data = jwt.verify(token, JWT_SECRET)
    req.user = data.user;
    next()
   }
   catch(error) {
    res.status(401).send({error: "Please authenticate using a valid email id"})
   }
}

module.exports = fetchUser;