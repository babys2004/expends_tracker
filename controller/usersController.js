import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import {findUserModel , createNewUserModel} from '../service/usersModels.js'
  export const login = async (req,res) => {
    const {username , password} = req.body;    
    try{
      const user = await findUserModel(username)
      if(user.length > 0){
        if(await bcrypt.compare(password, user[0].password)){  
          const token = jwt.sign({username:user[0].username,id:user[0].id},process.env.JWT_SECRET , {expiresIn:process.env.TOKEN_DEADLINE})
          res.status(200).json(token) 
        } else{
          res.status(400).json('parol yalnys!')
        }
      } else{
        res.json('beyle akaunt yok !')
      }
      }
      
     catch(error){
        console.log(error)
        res.status(400).json("yalnyslyk yuze cykdy !")
      }

  };
  
  export const register = async (req,res) =>{
    const { username, password } = req.body;
    try {  
      const checkUser = await findUserModel(username);
      if (checkUser.length > 0) {
        return res.status(400).json({ error: "Onun yaly user bar!" })
      } 
      const saltRounds = 10;
      const hashPassword = await bcrypt.hash(password, saltRounds);
      const newUser = await createNewUserModel(username,hashPassword);
      const token = jwt.sign(
      { username: newUser[0].username, id: newUser[0].id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(200).json({ message: "registrasiya boldy!", token });
  }
  catch (error) {
    console.error(error);
    res.status(500).json({ error: "registrasiya bolmady!" });
  }
  }


  
