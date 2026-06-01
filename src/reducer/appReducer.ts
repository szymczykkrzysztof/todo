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

export function todosReducer(state: AppState, action: Action): AppState {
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
