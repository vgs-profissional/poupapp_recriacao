import style from './transactionItem.module.css'

export const TransactionItem = ({ item }) => {
    const formater = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
    // Meu jeito:
    // const color = (item.value <= 0) ? `#F87828` : `#D6FF62`
    // Jeito dele:
    const detailAdditionalClass = (item.value <= 0) ? style.expense : style.income
    return (
        <>
            <div className={style.container}>
                {/*                     lista de estilos unida por um join */}
                <div className={[style.detail, detailAdditionalClass].join(' ')}>
                    <p className={style.description} /*style={{ color: `${color}` }}*/>
                        {item.description}
                    </p>
                    <p /*style={{ color: `${color}` }}*/>
                        {formater.format(item.value)}
                    </p>
                </div>
                <div className={style.date}>
                    {new Date(item.date).toLocaleDateString('pt-BR')}
                </div>
            </div>
        </>
    )
}