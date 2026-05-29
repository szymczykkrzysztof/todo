import {Button} from "../Button/Button.tsx";
import styles from './TodoItem.module.css'

type Props = {
    name: string
    done: boolean
    onDeleteButtonClick: () => void
    onDoneButtonClick: () => void
}
export const TodoItem = ({name, done, onDeleteButtonClick, onDoneButtonClick}: Props) => {
    return (<li className={styles.item}>
        <span className={`${styles.name} ${done ? styles.done : ""}`}>{name}</span>
        {!done && <Button onclick={onDoneButtonClick}>Zrobione</Button>}
        <Button onclick={onDeleteButtonClick}>Usuń</Button>
    </li>)
}
