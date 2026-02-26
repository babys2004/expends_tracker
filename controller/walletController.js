import {getAllWalletsModel , findWalletModelById , newWalletModel , updateWalletModel, findWalletModelByName} from '../service/walletModels.js'
  export const getAllWallets = async (req,res) => {
    const userId = req.user.id
    try{
      const result = await getAllWalletsModel(userId)
      if(result.length < 0){
        res.status(400).json('Sizde gapjyk yok taze gapjyk doredin!')
      }
      res.status(200).json(result)
    }catch(error){
      console.log(error)
      res.status(400).json('bir yerde yalnyslyk gitdi')
    }
  };
  export const createNewWallets = async (req,res) =>{
    const {name,balance} = req.body;
    const userId = req.user.id;
     try{
      if(!name || !balance){
        return res.status(400).json('maglumatlar doly dal')
      }
      const checkName = await findWalletModelByName(name,userId)
      if(checkName.length > 0){
        return res.status(400).json('Bu gapjyk on hem doredildi adyny uytgedin')
      }
      const newWallet = await newWalletModel(name,balance,userId)
      res.json(['kart doredildi !',newWallet])
    }catch(error){
      console.log(error)
      res.status(400).json('yalynyslyk yuze cykdy sonrak synysyp gorin')
    }
  };
  export const updateWallet = async (req,res) => {  
    const userId = req.user.id
    const id = req.params.id;
    const newBalance = req.body.balance
    try{  
      const oldBalance = await findWalletModelById(id,userId)
      const result = await updateWalletModel(oldBalance[0].balance,newBalance,id,userId)
      res.json(['balans uytgedildi !',result])
    }catch(error){
      console.log(error)
    }
  }


