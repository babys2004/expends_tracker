import {getAllExpensesModel , getAllWalletsModel} from "../service/downloadModel.js";

import { Parser } from "json2csv";
export const getData = async (req,res) => {
  const id = req.user.id
  const allExpenses = await getAllExpensesModel(id);

  const wallets = await getAllWalletsModel(id);
  const json2csvParser = new Parser();
  const csvExpense_list = json2csvParser.parse(allExpenses);
  const wallet_list = json2csvParser.parse(wallets)
  const multi_csv = csvExpense_list + wallet_list

  res.header("Content-Type", "text/csv");
  res.attachment("report.csv"); 
  res.send(multi_csv);
}
export default getData