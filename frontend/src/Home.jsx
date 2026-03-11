export default function Home() {
    return (
        <section>
            <div className="product">
                <img
                    src="https://images.booksense.com/images/711/691/9781800691711.jpg"
                    alt="The National Parks book"
                    style={{ width: '200px' }}
                />
                <div className="description">
                    <h3>National Parks</h3>
                    <h5>$50.00</h5>
                </div>
            </div>
            <form action="http://localhost:4242/create-checkout-session" method="POST">
                <label>
                    Quantity:
                    <input type="number" name="quantity" defaultValue={1} min={1} max={100} style={{ marginLeft: "10px" }} />
                </label>
                <button type="submit" style={{ display: "block", marginTop: "10px" }}>
                    Checkout
                </button>
            </form>
        </section>
    );
}
