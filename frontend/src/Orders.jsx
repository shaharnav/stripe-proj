import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Orders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetch('http://localhost:4242/orders')
            .then(res => res.json())
            .then(setOrders);
    }, []);

    return (
        <section>
            <h1>Order Report</h1>
            <ol>
                {orders.map((order, index) => (
                    <li key={index}>
                        Name: {order.name} | Email: {order.email} | Amount: ${(order.amount / 100).toFixed(2)}
                    </li>
                ))}
            </ol>
            <Link to="/">Go Back to Store</Link>
        </section>
    );
}
