
import { Button } from "../button"
import { Space } from "../space"

export const CashToCrypto = () => {
    return (
        <div className="cash-to-crypto">
            <h1>Comming Soon</h1>
            <Space value="1em" />
            <p>Cash to Crypto is almost here.
                Enter your email and we’ll let you know the moment it’s live.</p>
            <Space value="1em" />

            <form onSubmit={(e) => e.preventDefault()}>

                <label htmlFor="email">Email</label>
            <Space value=".4em" />
                <input type="email" id="email" placeholder="Enter your email"/>
                <Space value="1em" />
                    <Button onClick={() => {}} type="submit">Update me</Button>
            </form>

        </div>
    )
}