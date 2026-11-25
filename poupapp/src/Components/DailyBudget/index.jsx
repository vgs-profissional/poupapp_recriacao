import style from './dailybudget.module.css'
// Formatador pode ser de numero, lista, oq quiser
const formater = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const DailyBudget = ({ value }) => {
    return (
        <p className={style.dailybudget}>
            {formater.format(value)}
            {/* Use format pra formatar value usando a regra de formater  */}
        </p>
    )
}