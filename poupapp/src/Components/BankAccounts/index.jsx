import { Account } from "../Account"
import { Button } from "../Button"
import { IconWallet } from "../Icons"
import style from './bankAccount.module.css'

export const BankAccounts = () => {

    const contasBancarias = [
        { "bank": "Anybank", "balance": 1200 },
        { "bank": "Bytebank", "balance": 800 },
        { "bank": "Switch Bank", "balance": 1800 },
    ]
    return (
        <>
            <ul className={style.list}>
                {contasBancarias.map((conta, index) => {
                    return (
                        <li key={index}>
                            <Account conta={conta} />
                        </li>
                    )
                })}
            </ul>
            <div className={style.actions}>
                <Button >
                    <IconWallet /> Adicionar conta
                </Button>
            </div>
        </>
    )
}