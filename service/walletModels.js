import db from "../db.js";


  export const getAllWalletsModel = async (user_id) => {
    const result = await db.query(' select name, balance , id from wallet where user_id = $1',[user_id])
    return result.rows
  };
  export const newWalletModel = async (name,balance,user_id) => {
    const result = await db.query(' insert into wallet (name , balance , user_id) values ($1,$2,$3) returning name , balance, user_id' , [name ,balance , user_id])
    return result.rows
  };
  export const findWalletModelById = async (id,user_id) => {
    const result = await db.query(' select balance from wallet where id = $1 and user_id = $2' , [id,user_id])
    return result.rows
  };
  export const updateWalletModel = async (oldBalance,newBalance,id,user_id) => {
    const result = await db.query(' update wallet set balance = $1 where id = $2 and user_id = $3 returning balance , name' , [oldBalance  + newBalance , id,user_id])
    return result.rows
  }
  export const findWalletModelByName = async (pay_type_name,id) => {
    const wallet = await db.query('select name,balance,id from wallet where name = $1 and user_id = $2',[pay_type_name,id])
    return wallet.rows
  };
