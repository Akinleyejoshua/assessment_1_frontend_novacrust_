import styles from "./button.module.css";

export const Button:any = ({children, onClick, type, disabled, loading}:any) => {
    return (
        <button className={styles.button} onClick={onClick} type={type} disabled={disabled}>
            {loading ? "Loading..." : children}
        </button>
    )
}