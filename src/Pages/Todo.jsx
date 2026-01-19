import { useReducer } from "react"

export function Todo() {
    const initialState = {
        tasks: [],
        inputValue: '',
        loading: false,
    }

    const reducer = (state, action) => {
        switch (action.type) {
            case 'SET_INPUT': return {
                ...state,
                inputValue: action.payload
            }

            case 'ADD_TASK': {
                if (state.inputValue.trim() === "") return state;
                const newTask = { id: Date.now(), text: state.inputValue, completed: false }
                return {
                    ...state,
                    tasks: [...state.tasks, newTask],
                    inputValue: ""
                }
            }
            case 'TOGGLE_COMPLETION': {
                return {
                    ...state,
                    tasks: state.tasks.map(task => {
                        return task.id === action.payload ? { ...task, completed: !task.completed } : task
                    })
                }
            }

            case 'DELETE_TASK': {
                return {
                    ...state,
                    tasks: state.tasks.filter(task => task.id !== action.payload)
                }
            }

            default: return state;
        }
    }

    const [state, dispatch] = useReducer(reducer, initialState)

    return (
        <>
            <div className="flex flex-col items-center gap-[5px]">
                <h2> Todo App</h2>
                <input value={state.inputValue}
                    onChange={(e) => dispatch({ type: 'SET_INPUT', payload: e.target.value })}
                    className='border-[5px] border-gray-500' />
                <button onClick={() => dispatch({ type: 'ADD_TASK' })} className='bg-gray-500 w-[100px] text-white'>Add Task</button>

                <ul>
                    {
                        state.tasks?.map((task) => (
                            <li className="flex gap-[5px]" data-completed={task.completed} key={task.id}> {task.text}
                                <input onChange={() => dispatch({
                                    type: 'TOGGLE_COMPLETION',
                                    payload: task.id
                                })} type="checkbox" />
                                <button className="text-red-500" onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}> delete </button>
                            </li>
                        ))
                    }


                </ul>

            </div>

        </>
    )
}