import db from "../db.js";


  export const getAllExpensesModel = async (id) => {
    const result = await db.query(
    `SELECT e.id as haryt_id, e.describe, c.category, e.price, w.name
     FROM expends_list e
     JOIN categories c ON c.id = e.category_id
     JOIN wallet w ON w.id = e.pay_type
     WHERE e.user_id = $1`,
    [id]
  )
  return result.rows
  };
  export const getAllWalletsModel = async (id) => {
    const result = await db.query( "SELECT name, balance FROM wallet WHERE user_id = $1", [id] )
    return result.rows
  }
