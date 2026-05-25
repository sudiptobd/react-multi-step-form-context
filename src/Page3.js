import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./AppContext";

function Page3() {
    const { data, setData } = useContext(AppContext);
    const navigate = useNavigate();

    return (
        <div>
            <h2>Page 3</h2>

            <p>
                {data.firstname} {data.lastname}, {data.profession}<br />
                {data.street}, {data.city}, {data.state} {data.zip}
            </p>

            <input
                placeholder="Credit Card Number"
                value={data.creditcard}
                onChange={e => setData({ ...data, creditcard: e.target.value })}
            /><br />

            <label>
                <input
                    type="radio"
                    name="cardType"
                    value="Visa"
                    onChange={e => setData({ ...data, cardType: e.target.value })}
                />
                Visa
            </label>

            <label>
                <input
                    type="radio"
                    name="cardType"
                    value="Mastercard"
                    onChange={e => setData({ ...data, cardType: e.target.value })}
                />
                Mastercard
            </label><br /><br />

            <button onClick={() => navigate("/page4")}>Next</button>
        </div>
    );
}

export default Page3;
