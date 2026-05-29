import styles from './Form.module.css'
import {Button} from "../Button/Button.tsx";
import {type BaseSyntheticEvent, useState} from "react";

type Props = {
    onFormSubmit: (inputValue:string) => void
}
export default function Form({onFormSubmit}: Props) {
    const [inputValue, setInputValue] = useState('')
    return <form onSubmit={(event: BaseSyntheticEvent) => {
        event.preventDefault()
        onFormSubmit(inputValue);
    }} className={styles.form}>
        <input onChange={(event: BaseSyntheticEvent) => {
            setInputValue(event.target.value)
        }} className={styles.input} type="text" value={inputValue}/>
        <Button>Dodaj</Button>
    </form>
}