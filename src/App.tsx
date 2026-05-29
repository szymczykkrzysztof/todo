import {useState} from "react";
import {getSubHeading} from "./utils/getSubheading.ts";
import Form from "./components/Form/Form.tsx";
import {TodoItem} from "./components/TodoItem/TodoItem.tsx";
import styles from './App.module.css'


interface Todo {
    name: string;
    done: boolean;
    id: number;
}

function App() {
    const [todos, setTodos] = useState<Todo[]>([
        {name: 'Wyrzucic smieci', done: false, id: 1},
        {name: 'Wyprowadzic psa', done: true, id: 2}
    ])
    const [isFormShown, setIsFormShown] = useState(false)
    const onFormSubmit = (newTodoName: string) => {
        setIsFormShown(false)
        setTodos((prevTodos) => {
            const nextId = prevTodos.length > 0 ? (prevTodos.at(-1)?.id ?? 0) + 1 : 1;
            return [
                ...prevTodos, {name: newTodoName, done: false, id: nextId}
            ];
        })
    }
    const handleOnDoneButtonClick = (id: number) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => {
                if (todo.id !== id) {
                    return todo
                }
                return {
                    ...todo, done: true
                };
            })
        )
    }
    const handleOnDeleteButtonClick = (id: number) =>
        setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))


    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Do zrobienia</h1>
                    <h2>{getSubHeading(todos.length)}</h2>
                </div>

                {!isFormShown && <button onClick={() => {
                    setIsFormShown(true)
                }} className={styles.button}>+
                </button>}
            </header>
            {isFormShown && <Form onFormSubmit={onFormSubmit}/>}
            <ul>
                {todos.map(({id, name, done}) => (
                    <TodoItem key={id} name={name} done={done}
                              onDeleteButtonClick={handleOnDeleteButtonClick.bind(null, id)}
                              onDoneButtonClick={handleOnDoneButtonClick.bind(null, id)}/>
                ))}
            </ul>
        </div>
    )
}

export default App
