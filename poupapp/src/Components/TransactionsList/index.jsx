import { Transactions } from "../Transactions"

const items = [

    { "description": "iFood", "value": -20, "date": "2024-10-01T00:00:00-03:00" },

    { "description": "Papelaria Mila", "value": -80, "date": "2024-10-03T00:00:00-03:00" },

    { "description": "Freela (2ª parte)", "value": 1000, "date": "2024-10-03T00:00:00-03:00" },

    { "description": "Magazine Luiza", "value": -300, "date": "2024-10-05T00:00:00-03:00" }

]

export const TransactionsList = () => {
    return (
        <ul>
            {items.map((transactionItem) => {
                return (
                    <li>
                        <Transactions item={transactionItem} />
                    </li>
                )
            })}
        </ul>
    )
}