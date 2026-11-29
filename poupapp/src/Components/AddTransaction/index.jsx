import style from './addTransaction.module.css'
export const AddTransaction = ({ children }) => {
    return (
        <button className={style.button}>
            {children}
        </button>
    )
}