import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./AppContext";

function Page2() {
    const { data, setData } = useContext(AppContext);
    const navigate = useNavigate();

    return (
        <div>
            <h2>Page 2</h2>

            <p>{data.firstname} {data.lastname} – {data.profession}</p>

            <input
                placeholder="Street"
                value={data.street}
                onChange={e => setData({ ...data, street: e.target.value })}
            /><br />

            <input
                placeholder="City"
                value={data.city}
                onChange={e => setData({ ...data, city: e.target.value })}
            /><br />

            <input
                placeholder="Zip"
                value={data.zip}
                onChange={e => setData({ ...data, zip: e.target.value })}
            /><br />

            <select
                value={data.state}
                onChange={e => setData({ ...data, state: e.target.value })}
            >
                <option value="">Select State</option>
                <option>Iowa</option>
                <option>California</option>
            </select><br /><br />

            <button onClick={() => navigate("/page3")}>Next</button>
        </div>
    );
}

export default Page2;
