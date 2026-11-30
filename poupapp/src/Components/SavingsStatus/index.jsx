import { IconSavings } from "../Icons"
import { ProgressBar } from "../ProgressBar"
import style from './savingsstatus.module.css'

export const SavingsStatus = ({ percent }) => {
    return (
        <div className={style.container}>
            <p><IconSavings /> Economizar</p>
            <ProgressBar percent={percent} />
        </div>
    )
}