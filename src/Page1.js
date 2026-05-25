import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./AppContext";

function Page1() {
    const { data, setData } = useContext(AppContext);
    const navigate = useNavigate();

    return (
        <div>
            <h2>Page 1</h2>

            <input
                placeholder="Firstname"
                value={data.firstname}
                onChange={e => setData({ ...data, firstname: e.target.value })}
            /><br />

            <input
                placeholder="Lastname"
                value={data.lastname}
                onChange={e => setData({ ...data, lastname: e.target.value })}
            /><br />

            <select
                value={data.profession}
                onChange={e => setData({ ...data, profession: e.target.value })}
            >
                <option value="">Select Profession</option>
                <option>Programmer</option>
                <option>Manager</option>
                <option>Tester</option>
                <option>Architect</option>
            </select><br /><br />

            <button onClick={() => navigate("/page2")}>Next</button>
        </div>
    );
}

export default Page1;
