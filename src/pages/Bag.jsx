import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../App.jsx';
import ShopBagItem from '../components/ShopBagItem.jsx';
import './bag.css';

function Bag({ reference, sectionActive }) {
  const { bag, setBag, showToast } = useContext(AppContext);
  const [total, setTotal] = useState('0.00');
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  const handleTotalPayment = () => {
    const calculated = bag
      .map((game) => (game.price === 0 ? 0 : game.price * (1 - game.discount)))
      .reduce((accumulator, currentValue) => accumulator + currentValue, 0)
      .toFixed(2);
    return calculated;
  };

  useEffect(() => {
    setTotal(handleTotalPayment());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bag]);

  const handleConfirmCheckout = () => {
    const count = bag.length;
    const paid = total;
    setBag([]);
    setShowCheckoutModal(false);
    showToast(
      `Order confirmed! ${count} ${count === 1 ? 'game' : 'games'} ($${paid}) ready to play.`,
      'success'
    );
  };

  return (
    <section id="bag" className="app-section bag" ref={reference}>
      <div className="row mb-3">
        <div className="col-12 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <h2 className="sectionTitle">My Bag</h2>
          <span className="bag-count-pill">
            {bag.length} {bag.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>
      </div>

      {bag.length === 0 ? (
        <div className="empty-state">
          <i className="bi bi-bag"></i>
          <h3>Your bag is empty</h3>
          <p>
            Looks like you haven&apos;t added any Nintendo Switch games yet.
            Browse the store and grab your next adventure!
          </p>
          <button
            type="button"
            className="empty-cta"
            onClick={() => sectionActive('categories')}
          >
            <i className="bi bi-controller"></i> Browse Games
          </button>
        </div>
      ) : (
        <>
          <div className="shopBagTableWrap">
            <div className="table-responsive">
              <table className="shopBagTable table table-borderless align-middle mb-0">
                <thead>
                  <tr>
                    <th scope="col" className="text-center">
                      No.
                    </th>
                    <th scope="col">Preview</th>
                    <th scope="col">Game</th>
                    <th scope="col" className="text-center">
                      Price
                    </th>
                    <th scope="col" className="text-center">
                      Discount
                    </th>
                    <th scope="col" className="text-center">
                      Payment
                    </th>
                    <th scope="col" className="text-center">
                      Remove
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {bag.map((game, index) => (
                    <ShopBagItem key={game._id} game={game} index={index} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="row g-3 mt-4 align-items-center justify-content-between bag-summary-row">
            <div className="col-md-5 col-12">
              <div className="itemCount">
                <span>Total Items:</span>
                <strong>{bag.length}</strong>
              </div>
            </div>

            <div className="col-md-7 col-12 d-flex flex-wrap justify-content-md-end align-items-center gap-3">
              <div className="payment">
                <span>Total Payment:</span>
                <strong>${total}</strong>
              </div>
              <button
                type="button"
                className="checkoutBtn"
                onClick={() => setShowCheckoutModal(true)}
              >
                Check out <i className="bi bi-wallet-fill"></i>
              </button>
            </div>
          </div>
        </>
      )}

      {showCheckoutModal && (
        <div
          className="checkout-modal-backdrop"
          onClick={() => setShowCheckoutModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkoutModalTitle"
        >
          <div
            className="checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="checkout-modal-icon">
              <i className="bi bi-bag-check-fill"></i>
            </div>
            <h3 id="checkoutModalTitle">Confirm Your Order</h3>
            <p className="checkout-modal-sub">
              This is a demo checkout for RksPlay Nintendo Switch Store.
            </p>
            <div className="checkout-summary-box">
              <div>
                <span>Total Games</span>
                <strong>{bag.length}</strong>
              </div>
              <div>
                <span>Total Payment</span>
                <strong className="text-info">${total}</strong>
              </div>
            </div>
            <div className="checkout-modal-actions">
              <button
                type="button"
                className="modal-cancel-btn"
                onClick={() => setShowCheckoutModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="modal-confirm-btn"
                onClick={handleConfirmCheckout}
              >
                <i className="bi bi-check-lg"></i> Confirm Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Bag;
