

const User  = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt  =  require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};
console.log("JWT_SECRET::::::::::::::::::::", process.env.JWT_SECRET);


const registerUser = async (req,res)=>{
    try{
           const { name, email, phone, password } = req.body;
           if(!name || !email || !phone || !password){
            return res.status(400).json({message:"Please provide all the fields"})
           }

           const userExists =  await User.findOne({email}); 
           if(userExists){
            return res.status(400).json({message:"User already Exits"})
           }

           const salt  = await bcrypt.genSalt(10);
           const hashedPassword  = await bcrypt.hash(password,salt);

           const user  = await User.create({
            name,
            email,
            phone,
            password:hashedPassword,
           });
           
           res.status(201).json({
             message: "User created successfully ✅",
            _id:user.id,
            name:user.name,
              email: user.email,
      phone: user.phone,
      token: generateToken(user.id),
           })
 
     } catch (err) {
    res.status(500).json({ message: err.message });
  }
}


const loginUser = async (req, res) => {
try {
    const {email,password} = req.body;
    const user  = await User.findOne({email});
    if(!user){
        return res.status(400).json({message:"Invalid crencial"})
    } 
     const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
     res.status(200).json({
         message: "User logged in successfully ✅",
      _id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      token: generateToken(user.id),
    });
    } catch (err) {
    res.status(500).json({ message: err.message });
  }

}


module.exports = {registerUser,loginUser};


