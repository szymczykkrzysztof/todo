import {useReducer} from "react";
import {getSubHeading} from "./utils/getSubheading.ts";
import Form from "./components/Form/Form.tsx";
import {TodoItem} from "./components/TodoItem/TodoItem.tsx";
import styles from './App.module.css'


interface Todo {
    name: string;
    done: boolean;
    id: number;
}

interface AppState {
    todos: Todo[];
    isFormShown: boolean;
}

type Action =
    | { type: "delete"; id: number }
    | { type: "finish"; id: number }
    | { type: "add"; name: string }
    | { type: "toggleForm"; show: boolean };

function todosReducer(state: AppState, action: Action): AppState {
    switch (action.type) {
        case "delete":
            return {
                ...state,
                todos: state.todos.filter((todo) => todo.id !== action.id)
            };
        case "finish":
            return {
                ...state,
                todos: state.todos.map((todo) => {
                    if (todo.id !== action.id) {
                        return todo;
                    }
                    return {
                        ...todo, done: true
                    }
                })
            };
        case "add": {
            const nextId = state.todos.length > 0 ? (state.todos.at(-1)?.id ?? 0) + 1 : 1;
            return {
                ...state,
                todos: [
                    ...state.todos,
                    {name: action.name, done: false, id: nextId}
                ]
            };
        }
        case "toggleForm":
            return {
                ...state,
                isFormShown: action.show
            };
        default:
            return state;
    }
}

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
