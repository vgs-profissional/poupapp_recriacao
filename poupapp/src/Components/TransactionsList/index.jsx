import { AddTransaction } from "../AddTransaction"
import { IconCurrency } from "../Icons"
import { Transactions } from "../Transactions"
import style from './transactionList.module.css'

export const TransactionsList = () => {
    const items = [

        { "description": "iFood", "value": -20, "date": "2024-10-01T00:00:00-03:00" },

        { "description": "Papelaria Mila", "value": -80, "date": "2024-10-03T00:00:00-03:00" },

        { "description": "Freela (2ª parte)", "value": 1000, "date": "2024-10-03T00:00:00-03:00" },

        { "description": "Magazine Luiza", "value": -300, "date": "2024-10-05T00:00:00-03:00" }

    ]
    return (
        <ul>
            {items.map((transactionItem, index) => {
                return (
                    <li key={index}>
                        <Transactions item={transactionItem} />
                    </li>
                )
            })}
            <AddTransaction>
                <IconCurrency /> Adicionar transação
            </AddTransaction>
        </ul>
    )
}