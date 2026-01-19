import { useReducer } from "react"

export function Contact(){
  const userBalance = {balance: 2000}
    const reducer = (state, action)=>{
        switch(action.type){
            case 'DEPOSIT':  return { ...state, balance: state.balance + action.amount};
            case 'WITHDRAW':  return { ...state, balance: state.balance - action.amount};
            case 'RESET':  return { ...state, balance: userBalance.balance};
            
            default: return state;
        }
       

    }
  

const [state,dispatch] = useReducer(reducer, userBalance)

   
    return(
        <>
        <div className='flex items-center flex-col gap-[5px]' >
        <p>Bank balance:{state.balance}</p>
        <button className='bg-pink-500 w-[100px] text-white' onClick={()=> dispatch({type:'DEPOSIT', amount: 1000})}>Deposit</button>
        <button className='bg-purple-500 w-[100px] text-white' onClick={()=> dispatch({type:'WITHDRAW', amount: 100})}>Withdraw</button>
        <button className='bg-cyan-500 w-[100px] text-white' onClick={()=> dispatch({type:'RESET'})}>Reset</button>
        
        
        </div>
        </>
    )
}