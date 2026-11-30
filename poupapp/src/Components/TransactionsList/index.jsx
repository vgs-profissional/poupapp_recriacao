import { Button } from "../Button"
import { IconCurrency } from "../Icons"
import { TransactionItem } from "../TransactionItem"
import style from './transactionList.module.css'

export const TransactionsList = () => {
    const items = [

        { "description": "iFood", "value": -20, "date": "2024-10-01T00:00:00-03:00" },

        { "description": "Papelaria Mila", "value": -80, "date": "2024-10-03T00:00:00-03:00" },

        { "description": "Freela (2ª parte)", "value": 1000, "date": "2024-10-03T00:00:00-03:00" },

        { "description": "Magazine Luiza", "value": -300, "date": "2024-10-05T00:00:00-03:00" }

    ]
    let isHidden = true

    return (
        <>
            <ul className={style.list}>
                {items.map((transactionItem, index) => {
                    // Meu jeito:
                    isHidden = (index + 1 == items.length) ? true : false;

                    return (
                        <li key={index} >
                            <TransactionItem item={transactionItem} />
                            <hr hidden={isHidden} key={index} className={style.hr} />
                        </li>
                    )
                })}
            </ul>
            <div className={style.actions}>
                <Button>
                    <IconCurrency /> Adicionar transação
                </Button>
            </div>
        </>
    )
}