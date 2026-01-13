import styles from "./crypto-to-cash.module.css"
import { FormDropdown } from "../form-dropdown"
import { FaArrowAltCircleLeft, FaArrowLeft, FaBitcoin, FaCopy, FaEthereum } from "react-icons/fa"
import { Space } from "../space"
import { Dropdown } from "../dropdown"
import { Button } from "../button"
import { useState } from "react"
import { DropdownBar } from "../dropdownbar"
import { FaCircleCheck } from "react-icons/fa6"


export const CryptoToCash = () => {
    const [screen, setScreen] = useState(1);
    const [form, setForm] = useState({
        msg: "",
        error: "",

    })

    const [defaultDataYouPay, setDefaultDataYouPay] = useState({
        label: "ETH",
        value: "ETH",
        icon: null,
        iconPath: "./ETH.png"
    })

    const [defaultDataYouReceive, setDefaultDataYouReceive] = useState({
        label: "NGN",
        value: "NGN",
        icon: null,
        iconPath: "./NGN.png"
    })


    const selectedOptionYouPay = (option: any) => {
        setDefaultDataYouPay(option)
        // console.log(option)
    }

    const selectedOptionYouReceive = (option: any) => {
        setDefaultDataYouReceive(option)
        console.log(option)
    }

    const nextScreen = (screen: number) => {
        console.log(screen)
        setScreen(screen)
    }

    const handleFormStage1 = () => {
        nextScreen(2)
    }

    const handleFormStage2 = () => {
        nextScreen(3)
    }

    const handleFormStage3 = () => {
        nextScreen(4)
    }


    return (
        <>


            <div id="screen1" className={screen == 1 ? styles.active : styles.inactive}>
                <form onSubmit={(e) => e.preventDefault()}>
                    <section id="section1">
                        <FormDropdown title="You pay" value="1.00" dropdownOptions={[
                            {
                                label: "ETH",
                                value: "ETH",
                                icon: <FaEthereum />
                            },
                            {
                                label: "BTC",
                                value: "BTC",
                                icon: <FaBitcoin />
                            }
                        ]
                        } selectedOption={selectedOptionYouPay} defaultOption={defaultDataYouPay} />

                        <Space value="1rem" />

                        <FormDropdown title="You receive" value="1.00" dropdownOptions={[]} selectedOption={selectedOptionYouReceive} defaultOption={defaultDataYouReceive} />

                    </section>

                    <Space value="1rem" />

                    <section id="section2">
                        <h2>Pay From</h2>
                        <Space value=".4rem" />

                        <Dropdown values={[
                            {
                                label: "MetaMask",
                                value: "MetaMask",
                                icon: null,
                                iconPath: "./MetaMask.png"
                            },
                            {
                                label: "WalletConnect",
                                value: "WalletConnect",
                                icon: null,
                                iconPath: "./WalletConnect.png"
                            },
                            {
                                // label: "Rainbow",
                                value: "Rainbow",
                                icon: null,
                                iconPath: "./Rainbow.png"
                            },
                            {
                                value: "other",
                                label: "Other Crypto Wallets (Binance, Conibase, Bybit etc)",
                                icon: null,
                                iconPath: "./Wallet.png"
                            }
                        ]} />
                        <Space value="1rem" />

                        <h2>Pay To</h2>
                        <Space value=".4rem" />

                        <Dropdown values={[
                            {
                                label: "MetaMask",
                                value: "MetaMask",
                                icon: null,
                                iconPath: "./MetaMask.png"
                            },
                            {
                                label: "WalletConnect",
                                value: "WalletConnect",
                                icon: null,
                                iconPath: "./WalletConnect.png"
                            },
                            {
                                // label: "Rainbow",
                                value: "Rainbow",
                                icon: null,
                                iconPath: "./Rainbow.png"
                            },
                            {
                                value: "other",
                                label: "Other Crypto Wallets (Binance, Conibase, Bybit etc)",
                                icon: null,
                                iconPath: "./Wallet.png"
                            }
                        ]} />
                    </section>
                    <Space value="1em" />

                    {form.msg &&
                        <>
                            <p>{form.msg}</p>
                            <Space value="1em" />
                        </>


                    }
                    <Button onClick={handleFormStage1} type="submit">Convert now</Button>

                </form>
            </div>

            <div id="screen2" className={screen == 2 ? styles.active : styles.inactive}>
                <div className="topbar">
                    <FaArrowLeft onClick={() => nextScreen(1)} />
                    <h2>Recipenet Details</h2>
                    <div></div>
                </div>
                <Space value="1rem" />

                <form onSubmit={(e) => e.preventDefault()}>



                    <h3>Recipent Email</h3>
                    <Space value=".4rem" />
                    <input type="email" placeholder="Enter Recipenet Email" />
                    <Space value="1rem" />
                    <h3>Recipent phone number</h3>
                    <Space value=".4rem" />
                    <div className="input-phone">
                        <DropdownBar values={[
                            {
                                label: "+234",
                                value: "+234",
                                icon: null,
                                iconPath: "./NGN.png"
                            },
                        ]} />
                        <input type="number" placeholder="000-000-00000" />
                    </div>
                    <Space value="1em" />

                    {form.msg &&
                        <>
                            <p>{form.msg}</p>
                            <Space value="1em" />
                        </>


                    }

                    <Button onClick={handleFormStage2} type="submit">Next</Button>

                </form>
            </div>

            <div id="screen3" className={screen == 3 ? styles.active : styles.inactive}>
                <div className="topbar">
                    <FaArrowLeft onClick={() => nextScreen(1)} />
                    <h2>Send Eth to Address Below</h2>
                    <div></div>
                </div>
                <Space value="1rem" />
                <div className="eth-value">
                    <p>4LiV4YjbxsL6739MKghUd</p>
                    <Space value=".4rem" />

                    <FaCopy />
                </div>
                <Space value="1em" />

                <div className="details">
                    <div className="data">
                        <p>Amount to send</p>
                        <p>100 ETH <FaCopy /></p>
                    </div>
                    <div className="data">
                        <p>Network</p>
                        <p>ETH</p>
                    </div>
                    <div className="data">
                        <p>Wallet</p>
                        <p>MetaMask</p>
                    </div>
                </div>
                <Space value="1em" />
                <Button onClick={handleFormStage3} type="submit">I have Sent it</Button>
            </div>

            <div id="screen4" className={screen == 4 ? styles.active : styles.inactive}>
                <div className="navbrand">
                    <img src="./Brand.png"></img>
                    <h1>NOVASCUST</h1>
                </div>
                <Space value="1em" />

                <div className="info">
                    <FaCircleCheck className="icon" />
                    <Space value="1em" />

                    <h2>Your transaction is processing.</h2>
                    <Space value=".4em" />

                    <p>The recipient will receive it shortly.</p>
                </div>
                <Space value="1em" />

                <div className="details">
                    <div className="data">
                        <p>Transaction ID</p>
                        <p>NC123456789 <FaCopy /></p>
                    </div>

                </div>

                <Space value="1em" />

                <div onClick={() => nextScreen(1)} style={{ textAlign: "center", color: "#013941", cursor: "pointer" }}>go back to home</div>

            </div>

        </>
    )
}