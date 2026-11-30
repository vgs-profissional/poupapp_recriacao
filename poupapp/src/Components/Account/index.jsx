import { IconBank } from "../Icons"
import style from './account.module.css'

export const Account = ({ conta }) => {
    const formater = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
    return (
        <div className={style.container}>
            <div className={style.account}>
                <p><IconBank /> {conta.bank}</p>
            </div>
            <div className={style.saldo}>
                <p>Saldo</p>
                <p>{formater.format(conta.balance)}</p>
            </div>
        </div>
    )
}