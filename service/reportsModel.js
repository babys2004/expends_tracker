import db from "../db.js"
  export const getSummmaryAllExpensesModel = async (user_id) => {
    const summary = await db.query('SELECT  sum(price) as total , categories.category FROM expends_list join categories on expends_list.category_id = categories.id where user_id = $1 group by category',[user_id])
    return summary.rows
  };
  export const getTopModel = async (id) =>{
    const result = await db.query('SELECT  sum(price) as total , categories.category FROM expends_list join categories on expends_list.category_id = categories.id where user_id = $1 group by category order by total desc limit 2 ',[id])
    return result.rows
  };
  export const allMonthModel = async () => {
    const result = await db.query("select TO_CHAR(expends_list.date, 'YYYY-MM') AS year_month from expends_list group by year_month")
    return result.rows
  };
  export const allExpensesModel = async (user_id) => {
    const result = await db.query("select TO_CHAR(expends_list.date, 'YYYY-MM') AS year_month , * from expends_list where user_id = $1",[user_id])
    return result.rows
  };
  export const reportCategoriesModel = async () =>{
    const result = await db.query(' select * from categories')
    return result.rows
  }
