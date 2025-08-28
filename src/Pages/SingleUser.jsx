import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

export default function SingleUser() {
    const val = useParams();
    console.log(val);
    const [user, setUser] = useState({});
    const [load, setLoad] = useState(false);
    const [err, setError] = useState(false);

    const getData = () => {
        return fetch(`https://reqres.in/api/users/${val.user_id}`, {
            headers: {
                "x-api-key": "reqres-free-vi",
            },
        }).then((res) => res.json());
    };

    const fetchandGetUser = async () => {
        try {
            setLoad(true);
            const data = await getData();
            console.log(data);
            setUser(data);
            setLoad(false);
        } catch (error) {
            setError(true);
            setLoad(false);
            console.log(error);

        }
    };
    useEffect(() => {
        fetchandGetUser();
    }, []);

    if (load) {
        return <h1>Loading...</h1>
    }
    if (err) {
        return <h1>Something went wrong...</h1>
    }
    return (
        <div
            key={user?.data?.id}
            style={{ border: "1px solid red ", margin: "20px", padding: "20px" }}
        >
            <img src={user?.data?.avatar} style={{ width: "300px" }} alt="" />
            <h3>
                Name : {user?.data?.first_name} {user?.data?.last_name}
            </h3>
            <h4> Id : {user?.data?.id}</h4>
            <h5> Email : {user?.data?.email}</h5>
            <hr />
            <img src="" alt="" />
            <h4>Body : {user?.support?.text}</h4>
            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Debitis id sapiente aliquam impedit consequuntur ullam voluptatum optio molestias unde molestiae quo, fugiat omnis numquam saepe dolores reiciendis tempora ipsam. Consequuntur.
            </p>
        </div>
    );
}
