import {getSummmaryAllExpensesModel , getTopModel , allExpensesModel , reportCategoriesModel , allMonthModel} from '../service/reportsModel.js'

  export const getSummaryAll = async (req,res) =>{
    const userId = req.user.id
    try{
      const result = await getSummmaryAllExpensesModel(userId);
      res.json(result);
    }catch(error){
      console.log(error)
    }
  };
  export const getTop = async (req,res) => {
    const userId = req.user.id
    try{
      const result = await getTopModel(userId);
      res.json(result);
    }catch(error){
      console.log(error)
    }
  };
  export const getMonthly = async (req,res) => {
    const userId = req.user.id
    const yearMonth = req.query.yearMonth
    let allMonth = [] 
    try{
      if(yearMonth){
        allMonth.push({year_month:yearMonth})
      }else{
        allMonth = await allMonthModel()
      }
      const allExpenses = await allExpensesModel(userId)
      const sortByMonth = allMonth.map(item => {
        return {year_month:item.year_month,list:allExpenses.filter(i => { if(item.year_month == i.year_month) return i})}
      })
      if(sortByMonth.length < 2 && sortByMonth[0].list.length < 1){
        return res.status(200).json('Berlen date boyunca expense tapylmady')
      }
      console.log(sortByMonth[0].list.length)
      res.status(200).json(sortByMonth) 
    }catch(error){
      console.log(error)
      res.status(400).json('tazeden synysyp gorin !')
    } 
  };
  export const getCategories = async (req,res) => {
    
    try{
      const allCategory = await reportCategoriesModel()
      res.json(allCategory) 
    }catch(error){
      console.log(error)
      res.status(400).json('tazeden synysyp gorin !')
    } 
  }


