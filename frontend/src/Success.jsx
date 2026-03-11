import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

export default function Success() {
    const [params] = useSearchParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:4242/session-status?session_id=${params.get('session_id')}`)
            .then(res => res.json())
            .then(setData);
    }, [params]);

    if (!data) return <p>Loading...</p>;

    return (
        <section>
            <h1>Payment Successful!</h1>
            <p><strong>Customer:</strong> {data.customer}</p>
            <p><strong>Email:</strong> {data.email}</p>
            <p><strong>Amount Paid:</strong> ${(data.amount / 100).toFixed(2)}</p>
            <Link to="/">Go Back to Store</Link>
        </section>
    );
}
