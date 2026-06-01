import {useReducer} from "react";
import {getSubHeading} from "./utils/getSubheading.ts";
import Form from "./components/Form/Form.tsx";
import {TodoItem} from "./components/TodoItem/TodoItem.tsx";
import styles from './App.module.css'
import {todosReducer} from "./reducer/appReducer.ts";


function App() {
    const [{todos, isFormShown}, dispatch] = useReducer(todosReducer, {
        todos: [
            {name: 'Wyrzucic smieci', done: false, id: 1},
            {name: 'Wyprowadzic psa', done: true, id: 2}
        ],
        isFormShown: false
    });

    const onFormSubmit = (newTodoName: string) => {
        dispatch({type: "add", name: newTodoName});
        dispatch({type: "toggleForm", show: false});
    }

    const handleOnDoneButtonClick = (id: number) => {
        dispatch({type: "finish", id});
    }

    const handleOnDeleteButtonClick = (id: number) => {
        dispatch({type: "delete", id});
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Do zrobienia</h1>
                    <h2>{getSubHeading(todos.length)}</h2>
                </div>

                {!isFormShown && <button onClick={() => {
                    dispatch({type: "toggleForm", show: true})
                }} className={styles.button}>+
                </button>}
            </header>
            {isFormShown && <Form onFormSubmit={onFormSubmit}/>}
            <ul>
                {todos.map(({id, name, done}) => (
                    <TodoItem key={id} name={name} done={done}
                              onDeleteButtonClick={() => handleOnDeleteButtonClick(id)}
                              onDoneButtonClick={() => handleOnDoneButtonClick(id)}/>
                ))}
            </ul>
        </div>
    )
}

export default App
