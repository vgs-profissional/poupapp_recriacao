import { IconSavings } from "../Icons"
import styles from './savingsstatus.module.css'

export const SavingsStatus = ({ percent }) => {
    return (
        <div className={styles.container}>
            <p><IconSavings /> Economizar</p>
            {/* <label htmlFor="savingPercent"></label>
            <meter id="savingPercent" value={percent}>40%</meter> */}
        </div>
    )
}