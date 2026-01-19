import { useState } from 'react'


function Userprofile(){
  const userProfile = { Name: 'Steph', age: 18 , Bio: "Frontend developer"}
 const [user, setUser] = useState(userProfile)
 
 function updateUser(e){
  let inputValue = e?.target?.value
  let inputName =  e?.target?.name
  
  setUser((prevUser) => ({
      ...prevUser,
      [inputName]: inputValue
    }));
  }
   
  return(
    <>
    <div className='flex items-center flex-col'>
    <h1>{user.Name}</h1>
     <h1>{user.age}</h1>
      <h1>{user.Bio}</h1>

      <form className='flex gap-[5px]'>
      <input name='Name' className='border-[5px] border-pink-500' value={user.Name} onChange={updateUser} />
       <input name='age' className='border-[5px] border-blue-500 ' value = {user.age} onChange={updateUser}/>
        <input name='Bio'  className='border-[5px] border-gray-500' value={user.Bio} onChange={updateUser}/>
        <button className='bg-gray-500 w-[100px] text-white' onClick={()=> setUser((prevUser)=> ({...prevUser, userProfile}))}>Reset</button>
        </form>
        </div>
     
    </>
  )
}

export function Home(){
    return(
        <>
        <Userprofile/>
        </>
    )
}

