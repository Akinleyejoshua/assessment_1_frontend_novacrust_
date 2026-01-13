import { useState } from "react";
import styles from "./tabs.module.css";

export const Tabs: any = ({ links, components }: any) => {
    const [activeTab, setActiveTab] = useState(0);
    return (
        <div className={styles.tab}>
            <div className={styles.nav}>
                {links?.map((link: any, index: any) => (
                    <button className={`${styles.tabLinks} ${index === activeTab ? styles.active : ""}`} key={index} onClick={() => setActiveTab(index)}>{link}</button>
                ))}
            </div>


            {components?.map((component: any, index: any) => (
                <div key={index} className={styles.tab} style={{ display: index === activeTab ? "block" : "none" }}>
                    {component()}
                </div>
            ))}
        </div>
    )
}
