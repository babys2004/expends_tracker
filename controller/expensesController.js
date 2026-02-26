
import {getExpensesModel,findCategoryIdModel,findWalletModelById,findWalletModelByName,newExpenseModel,updateBalanceModel,findExpensesModel,updateExpensesModel,deleteExpensesModel}from '../service/expensesModels.js'


  export const getExpenses = async (req,res) => {
    const userId = req.user.id
    const { startDate , category, endDate , min , max , sort , order , wallet , search} = req.query
    try{
        const allExpenses = await getExpensesModel(userId,startDate , category, endDate , min , max , sort , order , wallet , search)
        if(allExpenses.length < 1){
          return res.status(200).json('expends yok')
        }
        res.status(200).json(allExpenses)
    }catch(error){
      console.error(error)
      res.status(400).json('yalnyslyk yuze cykdy')
    }
  };
  export const postExpenses = async (req,res) => {
    const userId = req.user.id
    const {describe,price,category,pay_type} = req.body
    try{
      if(!describe || !price || !category || !pay_type){
        return res.status(400).json('maglumatlar doly dal')
      }
      const category_id = await findCategoryIdModel(category)
      const wallet = await findWalletModelByName(pay_type,userId)
      if(!describe || !price || !category || !pay_type){
        return res.status(400).json('maglumatlar doly dal')
      }
      if(!category_id[0]){
        return res.status(400).json('beyle categoriya yok')
      }
      if(!wallet[0]){
        return res.status(400).json('beyle gapjygynyz yok')
      }
      const newExpense = newExpenseModel(describe,price,category_id[0].id,userId,wallet[0].id)
      const check_list =  await updateBalanceModel(wallet[0].balance - price,userId,pay_type)
      res.status(200).json([newExpense,`sowda ${price}man sowdanyn gornusi: ${check_list[0].name} galyndy:${check_list[0].balance}man`])
    }catch(error){
      console.error(error)
      res.status(400).json('Tazeden synans')
    }
  };
  export const putExpenses = async (req,res) => {
    const expends_id = req.params.id;
    const userId = req.user.id;
    let check_list = []
    const {describe,price,category} = req.body;
    try{
      const expenses = await findExpensesModel(userId,expends_id);
      const category_id = await findCategoryIdModel(category,userId);
      const wallet = await findWalletModelById(expenses[0].pay_type,userId)
      if( category && !category_id[0]){
        return res.status(400).json('categoriya tapylmady')
      }
      const newExpenses = {
        describe: describe || expenses[0].describe,
        price: price || expenses[0].price,
        category_id: category_id[0]?.id || expenses[0].category_id,
        pay_type : expenses[0].pay_type
      }
      const updateExpens = await updateExpensesModel(newExpenses.describe , newExpenses.price , newExpenses.category_id , newExpenses.pay_type , expends_id , userId)
      check_list = await updateBalanceModel(wallet[0].balance + expenses[0].price - newExpenses.price,userId,wallet[0].name)
      res.status(200).json([updateExpens[0],`sowda ${price}man sowdanyn:gornusi ${check_list[0].name}  galyndy:${check_list[0].balance}`])
    }catch(error){
      console.log(error)
      res.status(500).json('yalnyslyk yuze cykdy tazeden synanysyn !')
    }   
  };
  export const deleteExpenses = async (req,res) => {
    const expends_id = req.params.id
    const userId = req.user.id
    try{
      const expenses = await findExpensesModel(userId,expends_id);
      if(!expenses[0]){
        return res.status(400).json('beyle id-li expense yok! tazeden synysyp gor.')
      }
      const wallet = await findWalletModelById(expenses[0].pay_type,userId)
      const deletedExpenseInfo = deleteExpensesModel(expends_id,userId)
      const check_list = await updateBalanceModel(wallet[0].balance + expenses[0].price,userId,wallet[0].name)
      res.status(200).json([ deletedExpenseInfo,`ustunlikli pozuldy! Balance ${check_list[0].name}:${check_list[0].balance}`])
    }catch(error){ 
      console.log(error),
      res.status(400).json('yalnyslyk yuze cykdy')
    }
  }