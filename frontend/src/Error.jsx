import { Link } from 'react-router-dom';

export default function ErrorPage() {
    return (
        <section>
            <h1>Out of Stock!</h1>
            <p>Sorry, we have sold out of the National Parks book.</p>
            <Link to="/">Go Back to Store</Link>
        </section>
    );
}
