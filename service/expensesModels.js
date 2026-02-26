import db from '../db.js'

  export const getExpensesModel = async (userId,startDate , category, endDate , min , max , sort , order , wallet , search) => {
      let params = []
      let paramIndex = 2
      let query = ''
      params.push(userId)
      if(startDate && endDate){
      query += ` AND expends_list.date BETWEEN $${paramIndex} and $${paramIndex + 1}`
      params.push(startDate,endDate)
      paramIndex += 2
      }

      if(category){
        const category_id = await findCategoryIdModel(category)
        if(category_id.length < 1){
          return 'kategoriya tapylmady'
        }
        query +=` and category_id = $${paramIndex}`
        params.push(category_id[0].id)
        paramIndex++
      }

      if(wallet){
        const wallet_id = await findWalletModelByName(wallet,userId)
        if(wallet_id.length < 1){
          return 'gapjyk tapylmady'
        }
        query +=` and pay_type = $${paramIndex}`
        params.push(wallet_id[0].id)
        paramIndex++
      }

      if(max){ 
        query += ` and price < $${paramIndex}`
        params.push(max)
        paramIndex++
      }

      if(min){ 
        query += ` and price > $${paramIndex}`
        params.push(min)
        paramIndex++
      }

      if(search){
        query += ` and describe like '%' || $${paramIndex} || '%' `,
        params.push(search)
        paramIndex++  
      }

      if(sort && order){
        query += ` ordered by ${sort} ${order}` 
      } else if(sort && !order){
        query += ` ordered by ${sort} asc`
      }else if(!sort && order){
        query += ` ordered by date ${order}`
      }
    const allExpenses = await db.query(`select expends_list.id,describe,categories.category,price, TO_CHAR(expends_list.date, 'YYYY-MM-DD') as date,wallet.name from expends_list join categories on expends_list.category_id = categories.id join wallet on  expends_list.pay_type = wallet.id where expends_list.user_id = $1  ${query}`,params)
    return allExpenses.rows
  };
  export const findCategoryIdModel = async (category_name) => {
    const category_id = await db.query('select id from categories where category = $1',[category_name])
    return category_id.rows
  };
  export const findWalletModelById = async (pay_type_id,id) => {
    const wallet = await db.query('select name,balance,id from wallet where id = $1 and user_id = $2',[pay_type_id,id])
    return wallet.rows
  };
    export const findWalletModelByName = async (pay_type_name,id) => {
    const wallet = await db.query('select name,balance,id from wallet where name = $1 and user_id = $2',[pay_type_name,id])
    return wallet.rows
  };
  export const newExpenseModel = async (describe,price,category_id,user_id,pay_type) => {
    const result = await db.query(' insert into expends_list (describe , price , category_id, user_id , pay_type) values ($1,$2,$3,$4,$5) returning describe , price , category_id, user_id , pay_type',[describe , price , category_id , user_id , pay_type])
    return result.rows

  };
  export const updateBalanceModel = async (balance,user_id,wallet_name) => {
    const wallet_balance = await db.query(' update wallet set balance = $1 where user_id = $2 and name = $3 returning balance,name',[balance,user_id,wallet_name])
    return wallet_balance.rows
  };
  export const findExpensesModel = async (user_id,id) => {
    const expenses = await db.query(' select describe,price,category_id,pay_type from expends_list where user_id = $1 and id = $2',[user_id,id])
    return expenses.rows
  };
  export const updateExpensesModel = async (describe,price,category_id,pay_type,expends_id,user_id) =>{
    const updateExpens = await db.query('update expends_list set describe = $1 , price = $2 , category_id = $3 , pay_type = $4 where id = $5 and user_id = $6 returning *',[describe , price , category_id , pay_type , expends_id , user_id]);
    return updateExpens.rows
  };
  export const deleteExpensesModel = async (id,user_id) => {
    const result = await db.query(' delete from expends_list where id = $1 and user_id = $2 returning *',[id,user_id])
    return result.rows
  }

