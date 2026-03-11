import os
from flask import Flask, redirect, request, jsonify
from flask_cors import CORS
import stripe

stripe.api_key = 'sk_test_51T9ZqiRbcWTUmMrpD2Z9X8SZ29E2TPspyjokxZhszsIwZzUnb2S6Ttzi20kOBJnikboMfqi10ErihEoVnxfa2Dc400XF1mzfbw'

app = Flask(__name__)
CORS(app)

YOUR_DOMAIN = 'http://localhost:5173'
inventory = 100

@app.route('/create-checkout-session', methods=['POST'])
def create_checkout_session():
    global inventory
    quantity = int(request.form.get('quantity', 1))
    
    if inventory - quantity < 0:
        return redirect(f'{YOUR_DOMAIN}/error', code=303)
        
    try:
        session = stripe.checkout.Session.create(
            line_items=[{
                'price_data': {
                    'currency': 'usd',
                    'unit_amount': 5000,
                    'product_data': {
                        'name': 'National Parks',
                        'images': ['https://images.booksense.com/images/711/691/9781800691711.jpg'],
                    },
                },
                'quantity': quantity,
            }],
            billing_address_collection='required',
            mode='payment',
            success_url=YOUR_DOMAIN + '/success?session_id={CHECKOUT_SESSION_ID}',
            cancel_url=YOUR_DOMAIN + '/',
        )
        return redirect(session.url, code=303)
    except Exception as e:
        return str(e)

@app.route('/session-status', methods=['GET'])
def session_status():
    global inventory
    session = stripe.checkout.Session.retrieve(request.args.get('session_id'))
    
    # Deduct inventory upon successful session retrieve
    if session.status == 'complete':
        inventory -= (session.amount_total // 5000)
        
    return jsonify(
        customer=session.customer_details.name, 
        email=session.customer_details.email, 
        status=session.status, 
        amount=session.amount_total
    )

@app.route('/orders', methods=['GET'])
def orders():
    charges = stripe.Charge.list(limit=100)
    data = [
        {'name': c.billing_details.name, 'amount': c.amount, 'email': c.billing_details.email} 
        for c in charges.data if c.status == 'succeeded'
    ]
    return jsonify(data)

if __name__ == '__main__':
    app.run(port=4242, debug=True)
