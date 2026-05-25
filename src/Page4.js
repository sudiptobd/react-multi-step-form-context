import { useContext } from "react";
import { AppContext } from "./AppContext";

function Page4() {
    const { data } = useContext(AppContext);

    return (
        <div>
            <h2>Page 4 – Summary</h2>

            <p><b>Name:</b> {data.firstname} {data.lastname}</p>
            <p><b>Profession:</b> {data.profession}</p>
            <p><b>Address:</b> {data.street}, {data.city}, {data.state} {data.zip}</p>
            <p><b>Card:</b> {data.creditcard} ({data.cardType})</p>
        </div>
    );
}

export default Page4;
