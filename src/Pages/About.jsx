import { useState } from "react"

export function About() {
    const [password, setPassword] = useState('')
    const isPasswordCorrect = (password === "qwerty")
    let message = isPasswordCorrect ? "success" : "wrong"
   
    return (
        <>
            <div className='flex items-center flex-col'>
                <h3 className='text-center'>Write the correct password to unlock a secret message</h3>
                <p>{password}</p>
                {isPasswordCorrect && <p>{message}</p>}
                <input type='password' className='border-[5px] border-pink-500' value={password} onChange={(e) => setPassword(e?.target?.value)} />
            </div>
        </>
    )
}