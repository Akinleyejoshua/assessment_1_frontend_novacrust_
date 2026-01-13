import { FaArrowDown } from "react-icons/fa"
import styles from "./dropdown.module.css"
import { useState } from "react"

export const Dropdown: any = ({ values }: any) => {
    const [toggle, setToggle] = useState(false)
    return <div className={styles.optionsContainer} onClick={() => setToggle(!toggle)}>
        <div className={styles.optionsContainerHeader}>
            <h3>Select an option</h3>
            <FaArrowDown/>
        </div>
        {toggle && (
            <div className={styles.optionsContainerBody}>
                {values?.map((value: any, i: any) => {
                    return <div className={styles.option} key={i}>{value.icon == null ? <img src={value.iconPath} alt="" /> : value.icon}{value.label}</div>
                })}
            </div>
        )}
    </div>
}