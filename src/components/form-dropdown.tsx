import { FaArrowDown, FaSearch } from "react-icons/fa"
import styles from "./form-dropdown.module.css"
import { useState } from "react";
import { Space } from "./space";

export const FormDropdown = ({title, value, dropdownOptions, selectedOption, defaultOption}: any) => {
    const [toggle, setToggle] = useState(false);
    return (
        <div className={styles.container}>
            <small className={styles.title}>{title}</small>
            <div className={styles.valueContainer}>
                <p className={styles.value}>{value}</p>
                <div className={styles.dropdown} onClick={() => setToggle(!toggle)}>
                    {defaultOption && (
                        <div className={styles.defaultOption}>{defaultOption.icon == null ? <img src={defaultOption.iconPath} alt="" /> : defaultOption.icon}<Space value=".4rem"/>{defaultOption.label}</div>
                    )}
                    <FaArrowDown/>

                    {toggle && (
                    <div className={styles.optionsContainer}>
                        <div className={styles.search}>
                            <FaSearch/>
                            <input type="text" placeholder="Search"/>
                        </div>
                        <div className={styles.options}>
                            {dropdownOptions?.map((option: any) => (
                                <div className={styles.option} key={option.value} onClick={() => selectedOption(option)}>{
                                option.icon == null ?
                                    <img src={option.iconPath} alt="" /> :
                                    <div style={{fontSize: "1.4rem"}}>
                                        {option.icon}
                                    </div>
                                }{option.label} - {option.value}</div>
                            ))}
                        </div>
                    </div>
                    )}
                </div>
            </div>
        </div>
    )
}

