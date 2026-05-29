import * as React from "react";
import styles from './Button.module.css'

interface Props {
    children: React.ReactNode
    onclick?: () => void
}

export const Button = ({children, onclick}: Props) => {
    return <button className={styles.button} onClick={onclick}>{children}</button>
}