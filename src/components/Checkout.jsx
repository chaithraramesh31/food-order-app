import Modal from './UI/Modal';
import CartContext from '../store/CartContext.jsx';
import UserProgressContext from '../store/UserProgressContext.jsx';
import { useContext } from 'react';
import { currencyFormatter } from '../util/formatting.js';
import Input from './UI/Input.jsx';
import Button from './UI/Button.jsx';

export default function Checkout() {
  const cartContext = useContext(CartContext);
  const userProgressContext = useContext(UserProgressContext);

  const cartTotal = cartContext.items.reduce((totalPrice, item) => {
    return totalPrice + item.price * item.quantity;
  }, 0);

  function handleCloseCheckout() {
    userProgressContext.hideCheckout();
  }

  function handleSubmit(event) {
    event.preventDefault();

    const fd =new FormData(event.target);
    const customerData = Object.fromEntries(fd.entries());

    fetch('http://localhost:3000/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        order: {
          items: cartContext.items,
          customer: customerData
        }
      })
    });
  }

  return <Modal open={userProgressContext.progress === 'checkout'} onClose={handleCloseCheckout}>
    <form onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <p>Total Amount: {currencyFormatter.format(cartTotal)}</p>

      <Input label="Full Name" type="text" id="name" />
      <Input label="E-mail Address" type="email" id="email" />
      <Input label="Street" type="text" id="street" />
      <div className="control-row">
        <Input label="Postal Code" type="text" id="postal-code" />
        <Input label="City" type="text" id="city" />
      </div>

      <p className="modal-actions">
        <Button type="button" textOnly onClick={handleCloseCheckout}>
          Close
        </Button>
        <Button>Submit Order</Button>
      </p>
    </form>
  </Modal>
}