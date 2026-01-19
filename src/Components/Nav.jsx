import { Link } from "react-router-dom"

export function Nav() {
    return (
        <>
            <nav className='flex gap-[5px] ml-[10px] mt-[5px] text-purple-500'>
                <Link to="/">| Home |</Link>
                <Link to="/about">About |</Link>
                <Link to="/contact">Contact |</Link>
                <Link to="/task">Task |</Link>
                <Link to="/todo">Todo |</Link>
            </nav>

        </>
    )
}