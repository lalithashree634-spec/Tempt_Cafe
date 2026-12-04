import React from 'react';
import { Badge, Button, Input, InputNumber, Segmented, Space, Tag, Tooltip } from 'antd';
import { DeleteOutlined, EditOutlined, PauseCircleOutlined, PrinterOutlined, ShoppingCartOutlined, SnippetsOutlined, UserOutlined, } from '@ant-design/icons';
import { formatCurrency } from '../../../js/utils/billing.js';
/** Right-hand POS bill / cart panel reused across desktop column and mobile drawer. */
export const PosCartPanel = ({ cart, totalItemCount, heldCount, unpaidKotCount, activeKotNo, orderType, onOrderTypeChange, tableNo, onTableNoChange, showCustomer, onToggleCustomer, customerName, onCustomerNameChange, customerPhone, onCustomerPhoneChange, editingNoteKey, onToggleNoteEdit, onCloseNoteEdit, onUpdateQty, onUpdateNote, onClearCart, onHoldOrder, onOpenHeldDrawer, onOpenKotDrawer, showDiscount, onToggleDiscount, discountType, onDiscountTypeChange, discountValue, onDiscountValueChange, enableTax, totals, currencySymbol, paymentMethod, onPaymentMethodChange, showCashCalc, onOpenCashCalc, cashReceived, onCashReceivedChange, changeDue, paymentSplit, onPaymentSplitChange, onSendKot, onCheckout, }) => (<div className="pos-cart">
    <div className="pos-cart__head">
      <div className="pos-cart__title-row">
        <Space size={6}>
          <span className="pos-cart__title">
            Bill {totalItemCount > 0 ? `(${totalItemCount})` : ''}
          </span>
          {activeKotNo && <Tag>{activeKotNo}</Tag>}
        </Space>
        <Space size={4}>
          <Badge count={unpaidKotCount} size="small" color="var(--accent)" classNames={{ indicator: 'pos-cart-badge' }} offset={[-2, 2]}>
            <Button size="small" icon={<SnippetsOutlined />} onClick={onOpenKotDrawer}>
              KOTs
            </Button>
          </Badge>
          <Tooltip title="Hold current bill">
            <Button size="small" onClick={onHoldOrder} disabled={cart.length === 0}>
              Hold
            </Button>
          </Tooltip>
          <Badge count={heldCount} size="small" color="var(--accent)" classNames={{ indicator: 'pos-cart-badge' }} offset={[-2, 2]}>
            <Button size="small" icon={<PauseCircleOutlined />} onClick={onOpenHeldDrawer}>
              Saved
            </Button>
          </Badge>
          {cart.length > 0 && (<Tooltip title="Clear cart">
              <Button size="small" icon={<DeleteOutlined />} onClick={onClearCart}/>
            </Tooltip>)}
        </Space>
      </div>

      <div className="pos-cart__head-row">
        <Segmented size="small" value={orderType} onChange={(v) => onOrderTypeChange(v)} options={[
        { label: 'Dine-In', value: 'dine-in' },
        { label: 'Takeaway', value: 'takeaway' },
        { label: 'Delivery', value: 'delivery' },
    ]}/>
        <Space size={4}>
          {orderType === 'dine-in' && (<Input size="small" placeholder="Table #" value={tableNo} onChange={(e) => onTableNoChange(e.target.value)} className="pos-table-input"/>)}
          <Tooltip title="Customer name & phone">
            <Button size="small" type={showCustomer ? 'primary' : 'default'} icon={<UserOutlined />} onClick={onToggleCustomer}/>
          </Tooltip>
        </Space>
      </div>

      {showCustomer && (<div className="pos-cart__meta-row">
          <Input size="small" placeholder="Customer" value={customerName} onChange={(e) => onCustomerNameChange(e.target.value)}/>
          <Input size="small" type="tel" inputMode="tel" placeholder="Phone" value={customerPhone} onChange={(e) => onCustomerPhoneChange(e.target.value)}/>
        </div>)}
    </div>

    <div className="pos-cart__table-head">
      <span>Item</span>
      <span className="pos-cart__th-qty">Qty</span>
      <span className="pos-cart__th-amt">Amount</span>
      <span aria-hidden="true"/>
    </div>

    <div className="pos-cart__items">
      {cart.length === 0 ? (<div className="pos-cart__empty">
          <ShoppingCartOutlined className="pos-empty-icon"/>
          <span>Tap items on the left to start billing</span>
        </div>) : (cart.map((item) => {
        const key = item.lineKey ?? item.menuItemId;
        return (<div key={key} className="cart-line">
              <div className="cart-line__row">
                <div className="cart-line__info">
                  <div className="cart-line__title">{item.name}</div>
                  <div className="cart-line__sub">
                    <span>{formatCurrency(item.price, currencySymbol)}</span>
                    <button type="button" className="cart-line__note-btn" title="Add kitchen note" onClick={() => onToggleNoteEdit(key)}>
                      <EditOutlined /> {item.note ? `"${item.note}"` : 'Note'}
                    </button>
                  </div>
                </div>

                <div className="cart-line__qty-box">
                  <button type="button" aria-label="Decrease quantity" onClick={() => onUpdateQty(key, -1)}>
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => onUpdateQty(key, 1)}>
                    +
                  </button>
                </div>

                <span className="cart-line__amount">
                  {formatCurrency(item.price * item.qty, currencySymbol)}
                </span>

                <button type="button" className="cart-line__del" aria-label="Remove item" onClick={() => onUpdateQty(key, -item.qty)}>
                  <DeleteOutlined />
                </button>
              </div>

              {editingNoteKey === key && (<Input size="small" placeholder="Kitchen note (e.g. Less sugar, Parcel)" value={item.note ?? ''} onChange={(e) => onUpdateNote(key, e.target.value)} onPressEnter={onCloseNoteEdit}/>)}
            </div>);
    }))}
    </div>

    <div className="pos-cart__footer">
      {showDiscount && (<div className="cart-options-row">
          <span>Discount</span>
          <Space size={6}>
            <Segmented size="small" value={discountType} onChange={(v) => onDiscountTypeChange(v)} options={[
            { label: '%', value: 'percent' },
            { label: currencySymbol, value: 'flat' },
        ]}/>
            <InputNumber controls={false} inputMode="decimal" suffix={discountType === 'percent' ? '%' : undefined} prefix={discountType === 'flat' ? currencySymbol : undefined} size="small" min={0} max={discountType === 'percent' ? 100 : totals.subtotal} value={discountValue} onChange={(v) => onDiscountValueChange(Number(v ?? 0))} className="pos-discount-input"/>
          </Space>
        </div>)}

      <div className="totals-box">
        <div className="totals-box__row">
          <Space size={8}>
            <span>Subtotal</span>
            <button type="button" className="cart-link-btn" onClick={onToggleDiscount}>
              {showDiscount ? 'Remove disc' : '+ Discount'}
            </button>
          </Space>
          <span>{formatCurrency(totals.subtotal, currencySymbol)}</span>
        </div>

        {totals.discountAmount > 0 && (<div className="totals-box__row">
            <span>Discount</span>
            <span>−{formatCurrency(totals.discountAmount, currencySymbol)}</span>
          </div>)}

        {enableTax && (<div className="totals-box__row">
            <span>GST / Tax</span>
            <span>{formatCurrency(totals.taxAmount, currencySymbol)}</span>
          </div>)}

        <div className="totals-box__row totals-box__row--grand">
          <span>Total</span>
          <span>{formatCurrency(totals.total, currencySymbol)}</span>
        </div>
      </div>

      <div className="pay-methods">
        {['cash', 'upi', 'card', 'split'].map((method) => (<button key={method} type="button" className={`pay-methods__btn ${paymentMethod === method ? 'pay-methods__btn--active' : ''}`} onClick={() => onPaymentMethodChange(method)}>
            {method.toUpperCase()}
          </button>))}
      </div>

      {paymentMethod === 'cash' && totals.total > 0 && (<div>
          {!showCashCalc ? (<div className="pos-cash-calc-wrap">
              <button type="button" className="cart-link-btn" onClick={onOpenCashCalc}>
                + Cash change calculator
              </button>
            </div>) : (<div className="pos-cash-row">
              <Space size={4}>
                <InputNumber controls={false} inputMode="decimal" prefix={currencySymbol} size="small" min={0} placeholder="Cash Given" value={cashReceived} onChange={(v) => onCashReceivedChange(v === null || v === undefined ? undefined : Number(v))} className="pos-cash-input"/>
                <Button size="small" onClick={() => onCashReceivedChange(totals.total)}>
                  Exact
                </Button>
              </Space>
              <span className="pos-cash-change">
                Change: <strong>{formatCurrency(changeDue, currencySymbol)}</strong>
              </span>
            </div>)}
        </div>)}

      {paymentMethod === 'split' && (<div className="pos-split-grid">
          <InputNumber controls={false} inputMode="decimal" size="small" min={0} prefix="Cash " value={paymentSplit.cash} onChange={(v) => onPaymentSplitChange({ cash: Number(v ?? 0) })}/>
          <InputNumber controls={false} inputMode="decimal" size="small" min={0} prefix="UPI " value={paymentSplit.upi} onChange={(v) => onPaymentSplitChange({ upi: Number(v ?? 0) })}/>
          <InputNumber controls={false} inputMode="decimal" size="small" min={0} prefix="Card " value={paymentSplit.card} onChange={(v) => onPaymentSplitChange({ card: Number(v ?? 0) })}/>
        </div>)}

      <div className="cart-actions">
        <Button icon={<SnippetsOutlined />} onClick={onSendKot} disabled={cart.length === 0}>
          KOT
        </Button>
        <Button type="primary" icon={<PrinterOutlined />} disabled={cart.length === 0} onClick={onCheckout}>
          Pay {formatCurrency(totals.total, currencySymbol)}
        </Button>
      </div>
    </div>
  </div>);
