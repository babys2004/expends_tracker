import db from '../db.js'

  export const findUserModel = async (username) =>{
    const user = await db.query("select * from users where username = $1 " , [username])
    return user.rows   
  };
  export const createNewUserModel = async (user,hash) =>{
    const result = await db.query( 'INSERT INTO users(username,password) VALUES ($1,$2) RETURNING id, username', [user, hash])
    return result.rows
  }
  














