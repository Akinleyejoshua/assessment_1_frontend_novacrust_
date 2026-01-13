import { FaArrowDown } from "react-icons/fa"
import styles from "./dropdownbar.module.css"
import { useState } from "react"

export const DropdownBar: any = ({ values}: any) => {
    const [toggle, setToggle] = useState(false)
    const defaultOption = values[0]
    return <div id="dropdownbar" className={styles.optionsContainer} onClick={() => setToggle(!toggle)}>
        {defaultOption.icon == null ? <img src={defaultOption.iconPath} alt="" /> : defaultOption.icon}{defaultOption.label}
        <FaArrowDown/>
        {toggle && (
            <div className={styles.optionsContainerBody}>
                {values?.map((value: any, i: any) => {
                    return <div className={styles.option} key={i}>{value.icon == null ? <img src={value.iconPath} alt="" /> : value.icon}{value.label}</div>
                })}
            </div>
        )}
    </div>
}