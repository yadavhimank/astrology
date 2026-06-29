"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { GemSVG, RudSVG, inr } from "@/lib/helpers";
import { Stepper } from "@/components/stepper";
import { Breadcrumb } from "@/components/breadcrumb";
import type { CartItem } from "@/lib/types";

const STEP_LABELS = ["Cart", "Address", "Payment", "Confirmed"];
const SHIPPING_FEE = 120;
const SHIPPING_THRESHOLD = 5000;

function calcShipping(subtotal: number) {
  return subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}

interface AddrForm {
  name: string; phone: string; email: string;
  address: string; city: string; state: string; pin: string;
}
type AddrErrors = Partial<Record<keyof AddrForm, string>>;
type PayMethod = "upi" | "card" | "cod";

const BLANK_ADDR: AddrForm = {
  name: "", phone: "", email: "",
  address: "", city: "", state: "", pin: "",
};

const INPUT_CLS =
  "w-full rounded-input border border-line bg-cream px-3 py-2.5 font-body text-[16px] text-ink focus:border-amber focus:outline-none";
const LABEL_CLS =
  "font-display text-[11px] uppercase tracking-[0.14em] text-muted block mb-1.5";
const ERROR_CLS = "font-body text-[12px] mt-1" as const;

function Field({
  label, id, error, children,
}: {
  label: string; id?: string; error?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={LABEL_CLS}>{label}</label>
      {children}
      {error && (
        <p className={ERROR_CLS} style={{ color: "#c0263a" }}>{error}</p>
      )}
    </div>
  );
}

function ItemThumb({ item, size = 56 }: { item: CartItem; size?: number }) {
  const scale = size / 64;
  return (
    <div
      style={{
        width: size, height: size,
        borderRadius: 8, flexShrink: 0, overflow: "hidden",
        background: `radial-gradient(ellipse 70% 70% at 50% 50%, ${item.color}22, #fffaf2)`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      <div style={{ transform: `scale(${scale})`, transformOrigin: "center" }}>
        {item.type === "gem" ? <GemSVG color={item.color} /> : <RudSVG color={item.color} />}
      </div>
    </div>
  );
}

function OrderSidebar({ items, subtotal }: { items: CartItem[]; subtotal: number }) {
  const ship  = calcShipping(subtotal);
  const total = subtotal + ship;
  return (
    <aside style={{ alignSelf: "start", position: "sticky", top: "88px" }}>
      <div className="rounded-panel border border-line bg-card" style={{ padding: "24px 22px" }}>
        <p
          className="font-display text-[11px] uppercase tracking-[0.18em] mb-5"
          style={{ color: "#b4690e" }}
        >
          Order Summary
        </p>
        <div className="space-y-3 mb-5">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-3">
              <ItemThumb item={item} size={44} />
              <div className="flex-1 min-w-0">
                <p className="font-body text-ink truncate" style={{ fontSize: "14px" }}>{item.name}</p>
                <p className="font-body text-muted" style={{ fontSize: "12px" }}>{item.planet} · ×{item.qty}</p>
              </div>
              <p className="font-display font-semibold text-ink shrink-0" style={{ fontSize: "14px" }}>
                {inr(item.price * item.qty)}
              </p>
            </div>
          ))}
        </div>
        <div className="border-t border-line pt-4 space-y-2">
          <div className="flex justify-between">
            <span className="font-body text-muted" style={{ fontSize: "14px" }}>Subtotal</span>
            <span className="font-body text-ink"   style={{ fontSize: "14px" }}>{inr(subtotal)}</span>
          </div>
          <div className="flex justify-between items-baseline">
            <span className="font-body text-muted" style={{ fontSize: "14px" }}>Shipping</span>
            <span
              className="font-body font-medium"
              style={{ fontSize: "14px", color: ship === 0 ? "#1f8a5a" : "#3a1306" }}
            >
              {ship === 0 ? "Free" : inr(ship)}
            </span>
          </div>
          {ship > 0 && (
            <p className="font-body text-muted" style={{ fontSize: "11px", lineHeight: 1.4 }}>
              Free shipping on orders above {inr(SHIPPING_THRESHOLD)}
            </p>
          )}
        </div>
        <div className="border-t border-line mt-4 pt-4 flex justify-between items-baseline">
          <span className="font-display font-semibold text-ink" style={{ fontSize: "16px" }}>Total</span>
          <span className="font-display font-bold text-ink" style={{ fontSize: "20px" }}>{inr(total)}</span>
        </div>
      </div>
    </aside>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <svg viewBox="0 0 64 64" width="72" height="72" fill="none" style={{ opacity: 0.35, marginBottom: "24px" }}>
        <circle cx="32" cy="32" r="30" stroke="#b4690e" strokeWidth="1.5" />
        <path d="M20 24 H22 L26 40 H40 L44 28 H26" stroke="#b4690e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="28" cy="44" r="2" fill="#b4690e" />
        <circle cx="38" cy="44" r="2" fill="#b4690e" />
      </svg>
      <h2 className="font-display font-semibold text-ink mb-3" style={{ fontSize: "26px" }}>
        Your cart is empty
      </h2>
      <p className="font-body text-muted mb-8" style={{ fontSize: "17px" }}>
        Add a gemstone or rudraksha to get started.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/shop" className="btn btn-solid">Browse certified gemstones</Link>
        <Link href="/shop" className="btn btn-light">Explore rudraksha collection</Link>
      </div>
    </div>
  );
}

function CartStep({
  items, changeQty, removeItem, onNext,
}: {
  items: CartItem[];
  changeQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  onNext: () => void;
}) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const ship     = calcShipping(subtotal);
  return (
    <div>
      <div className="rounded-panel border border-line bg-card divide-y divide-line overflow-hidden">
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-4 p-5">
            <ItemThumb item={item} size={60} />
            <div className="flex-1 min-w-0">
              <p className="font-display text-[11px] uppercase tracking-[0.16em] mb-0.5" style={{ color: "#b4690e" }}>
                {item.planet}
              </p>
              <p className="font-display font-semibold text-ink" style={{ fontSize: "16px" }}>{item.name}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => changeQty(item.id, -1)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-line font-display text-[16px] text-ink transition-colors hover:border-amber hover:text-amber"
                aria-label="Decrease quantity"
              >−</button>
              <span className="font-display font-semibold text-ink w-7 text-center" style={{ fontSize: "15px" }}>
                {item.qty}
              </span>
              <button
                type="button"
                onClick={() => changeQty(item.id, +1)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-line font-display text-[16px] text-ink transition-colors hover:border-amber hover:text-amber"
                aria-label="Increase quantity"
              >+</button>
            </div>
            <p className="font-display font-semibold text-ink shrink-0 w-24 text-right" style={{ fontSize: "16px" }}>
              {inr(item.price * item.qty)}
            </p>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="shrink-0 font-body text-[13px] text-muted underline transition-colors hover:text-ink"
            >Remove</button>
          </div>
        ))}
      </div>
      <p className="mt-3 font-body text-muted text-right" style={{ fontSize: "14px" }}>
        {ship === 0 ? "✓ Free shipping on this order" : `Shipping ₹120 — free above ${inr(SHIPPING_THRESHOLD)}`}
      </p>
      <div className="mt-8 flex items-center justify-between gap-4 flex-wrap">
        <Link href="/shop" className="font-display text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber">
          ← Continue shopping
        </Link>
        <button type="button" onClick={onNext} className="btn btn-solid">Proceed to address →</button>
      </div>
    </div>
  );
}

function validateAddr(addr: AddrForm): AddrErrors {
  const err: AddrErrors = {};
  if (!addr.name.trim())                                err.name    = "Name is required";
  if (addr.phone.replace(/\D/g, "").length < 7)        err.phone   = "Enter a valid phone number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr.email)) err.email   = "Enter a valid email";
  if (!addr.address.trim())                             err.address = "Address is required";
  if (!addr.city.trim())                                err.city    = "City is required";
  if (!addr.state.trim())                               err.state   = "State is required";
  if (!/^\d{6}$/.test(addr.pin))                       err.pin     = "PIN must be exactly 6 digits";
  return err;
}

function AddressStep({
  addr, setAddr, errors, onBack, onNext,
}: {
  addr: AddrForm;
  setAddr: React.Dispatch<React.SetStateAction<AddrForm>>;
  errors: AddrErrors;
  onBack: () => void;
  onNext: () => void;
}) {
  function set(key: keyof AddrForm) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setAddr(prev => ({ ...prev, [key]: e.target.value }));
  }
  return (
    <div>
      <div className="rounded-panel border border-line bg-card" style={{ padding: "32px 28px" }}>
        <h3 className="font-display font-semibold text-ink mb-1" style={{ fontSize: "20px" }}>Your details</h3>
        <p className="font-body text-muted mb-8" style={{ fontSize: "16px" }}>
          So we can prepare your order and dispatch to the right address.
        </p>
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
            <Field label="Full Name" id="addr-name" error={errors.name}>
              <input id="addr-name" type="text" value={addr.name} onChange={set("name")} placeholder="Your full name"
                className={INPUT_CLS} style={errors.name ? { borderColor: "#c0263a" } : {}} />
            </Field>
            <Field label="Phone" id="addr-phone" error={errors.phone}>
              <input id="addr-phone" type="tel" value={addr.phone} onChange={set("phone")} placeholder="+91 98765 43210"
                className={INPUT_CLS} style={errors.phone ? { borderColor: "#c0263a" } : {}} />
            </Field>
          </div>
          <Field label="Email" id="addr-email" error={errors.email}>
            <input id="addr-email" type="email" value={addr.email} onChange={set("email")} placeholder="you@example.com"
              className={INPUT_CLS} style={errors.email ? { borderColor: "#c0263a" } : {}} />
          </Field>
          <Field label="Address Line" id="addr-address" error={errors.address}>
            <input id="addr-address" type="text" value={addr.address} onChange={set("address")} placeholder="Street, locality, landmark"
              className={INPUT_CLS} style={errors.address ? { borderColor: "#c0263a" } : {}} />
          </Field>
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
            <Field label="City" id="addr-city" error={errors.city}>
              <input id="addr-city" type="text" value={addr.city} onChange={set("city")} placeholder="City"
                className={INPUT_CLS} style={errors.city ? { borderColor: "#c0263a" } : {}} />
            </Field>
            <Field label="State" id="addr-state" error={errors.state}>
              <input id="addr-state" type="text" value={addr.state} onChange={set("state")} placeholder="State"
                className={INPUT_CLS} style={errors.state ? { borderColor: "#c0263a" } : {}} />
            </Field>
          </div>
          <Field label="PIN Code" id="addr-pin" error={errors.pin}>
            <input id="addr-pin" type="text" inputMode="numeric" maxLength={6} value={addr.pin} onChange={set("pin")}
              placeholder="6-digit PIN" className={INPUT_CLS}
              style={{ maxWidth: "200px", ...(errors.pin ? { borderColor: "#c0263a" } : {}) }} />
          </Field>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
        <button type="button" onClick={onBack}
          className="font-display text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber">
          ← Back to cart
        </button>
        <button type="button" onClick={onNext} className="btn btn-solid">Continue to payment →</button>
      </div>
    </div>
  );
}

interface PayState {
  method: PayMethod; setMethod: (m: PayMethod) => void;
  upiId: string; setUpiId: (v: string) => void;
  cardNum: string; setCardNum: (v: string) => void;
  cardExpiry: string; setCardExpiry: (v: string) => void;
  cardCvv: string; setCardCvv: (v: string) => void;
}

function PayCard({
  value, current, onChange, label, desc, children,
}: {
  value: PayMethod; current: PayMethod; onChange: () => void;
  label: string; desc: string; children?: React.ReactNode;
}) {
  const active = value === current;
  return (
    <label
      className="block rounded-card border cursor-pointer transition-all duration-150"
      style={{ padding: "18px 20px", borderColor: active ? "#b4690e" : "#e0c39a", backgroundColor: active ? "#fffdf8" : "transparent" }}
    >
      <div className="flex items-start gap-3">
        <input type="radio" name="pay-method" checked={active} onChange={onChange}
          className="mt-0.5 shrink-0" style={{ accentColor: "#c89247", width: 16, height: 16 }} />
        <div className="flex-1">
          <p className="font-display font-semibold text-ink" style={{ fontSize: "15px" }}>{label}</p>
          <p className="font-body text-muted" style={{ fontSize: "14px", marginTop: "2px" }}>{desc}</p>
          {active && children && (
            <div className="mt-4" onClick={e => e.stopPropagation()}>{children}</div>
          )}
        </div>
      </div>
    </label>
  );
}

function PaymentStep({
  pay, total, onBack, onPay,
}: {
  pay: PayState; total: number; onBack: () => void; onPay: () => void;
}) {
  return (
    <div>
      <div className="rounded-panel border border-line bg-card" style={{ padding: "32px 28px" }}>
        <h3 className="font-display font-semibold text-ink mb-1" style={{ fontSize: "20px" }}>Payment</h3>
        <p className="font-body text-muted mb-6" style={{ fontSize: "16px" }}>
          Prototype checkout — no real charge is made.
        </p>
        <div className="flex flex-col gap-3">
          <PayCard value="upi" current={pay.method} onChange={() => pay.setMethod("upi")}
            label="UPI" desc="Pay via UPI ID, PhonePe, GPay or any UPI app.">
            <input type="text" value={pay.upiId} onChange={e => pay.setUpiId(e.target.value)}
              placeholder="yourname@upi" className={INPUT_CLS} />
          </PayCard>
          <PayCard value="card" current={pay.method} onChange={() => pay.setMethod("card")}
            label="Card" desc="Credit or debit card — Visa, Mastercard, RuPay.">
            <div className="flex flex-col gap-3">
              <input type="text" value={pay.cardNum} onChange={e => pay.setCardNum(e.target.value)}
                placeholder="Card number" maxLength={19} className={INPUT_CLS} />
              <div className="grid gap-3" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <input type="text" value={pay.cardExpiry} onChange={e => pay.setCardExpiry(e.target.value)}
                  placeholder="MM / YY" maxLength={7} className={INPUT_CLS} />
                <input type="text" value={pay.cardCvv} onChange={e => pay.setCardCvv(e.target.value)}
                  placeholder="CVV" maxLength={4} className={INPUT_CLS} />
              </div>
            </div>
          </PayCard>
          <PayCard value="cod" current={pay.method} onChange={() => pay.setMethod("cod")}
            label="Cash on Delivery" desc="Pay cash when your order arrives. Available across India." />
        </div>
        <p className="mt-6 rounded-card border border-line px-4 py-3 font-body text-muted text-center"
          style={{ fontSize: "13px", backgroundColor: "#fffdf8" }}>
          🔒 Prototype checkout — no real charge is made.
        </p>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
        <button type="button" onClick={onBack}
          className="font-display text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber">
          ← Back to address
        </button>
        <button type="button" onClick={onPay} className="btn btn-solid">Pay {inr(total)} →</button>
      </div>
    </div>
  );
}

function ConfirmedStep({ orderRef }: { orderRef: string }) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <div
        className="mb-8 flex h-[88px] w-[88px] items-center justify-center rounded-full"
        style={{ background: "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)" }}
      >
        <svg viewBox="0 0 36 36" width="40" height="40" fill="none">
          <path d="M7 18 L14 25 L29 10" stroke="#fff7ec" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="eyebrow mb-3">Thank you</p>
      <h2 className="font-display font-semibold text-ink mb-4" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>
        Order confirmed
      </h2>
      <p className="font-body text-muted mb-3" style={{ fontSize: "17px", lineHeight: 1.6, maxWidth: "480px" }}>
        Your energised pieces are being prepared and abhimantrit before dispatch.
      </p>
      <p className="font-body text-muted mb-6" style={{ fontSize: "17px" }}>Delivery in 4–7 business days.</p>
      <div className="rounded-card border border-line bg-card mb-10" style={{ padding: "16px 28px" }}>
        <p className="font-display text-[11px] uppercase tracking-[0.18em] mb-1" style={{ color: "#b4690e" }}>
          Order reference
        </p>
        <p className="font-display font-bold text-ink" style={{ fontSize: "22px", letterSpacing: "0.06em" }}>
          {orderRef}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/shop" className="btn btn-solid">Continue shopping</Link>
        <Link href="/" className="btn btn-light">Back to home</Link>
      </div>
    </div>
  );
}

export function CartPageClient() {
  const { items, changeQty, removeItem, clearCart, cartSubtotal } = useCart();

  const [step, setStep] = useState(0);

  const [addr,       setAddr]       = useState<AddrForm>(BLANK_ADDR);
  const [addrErrors, setAddrErrors] = useState<AddrErrors>({});

  const [payMethod,  setPayMethod]  = useState<PayMethod>("upi");
  const [upiId,      setUpiId]      = useState("");
  const [cardNum,    setCardNum]    = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv,    setCardCvv]    = useState("");

  const [orderRef, setOrderRef] = useState("");

  const subtotal = cartSubtotal();
  const ship     = calcShipping(subtotal);
  const total    = subtotal + ship;

  function goAddress() { setStep(1); }

  function goPayment() {
    const errs = validateAddr(addr);
    if (Object.keys(errs).length) { setAddrErrors(errs); return; }
    setAddrErrors({});
    setStep(2);
  }

  function goConfirmed() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const ref = "DD-" + Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    setOrderRef(ref);
    clearCart();
    setStep(3);
  }

  const pay: PayState = {
    method: payMethod, setMethod: setPayMethod,
    upiId, setUpiId, cardNum, setCardNum,
    cardExpiry, setCardExpiry, cardCvv, setCardCvv,
  };

  const twoCol = step < 3 && items.length > 0;

  return (
    <main>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-8 pb-4">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart & Checkout" }]} />
        <div className="mt-8">
          <Stepper steps={STEP_LABELS} current={step} />
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pb-20 pt-8">
        {step === 3 ? (
          <ConfirmedStep orderRef={orderRef} />
        ) : items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div
            className={twoCol ? "grid gap-8 items-start grid-cols-1 lg:grid-cols-[1fr_380px]" : ""}
          >
            <div>
              {step === 0 && (
                <CartStep items={items} changeQty={changeQty} removeItem={removeItem} onNext={goAddress} />
              )}
              {step === 1 && (
                <AddressStep addr={addr} setAddr={setAddr} errors={addrErrors} onBack={() => setStep(0)} onNext={goPayment} />
              )}
              {step === 2 && (
                <PaymentStep pay={pay} total={total} onBack={() => setStep(1)} onPay={goConfirmed} />
              )}
            </div>
            <OrderSidebar items={items} subtotal={subtotal} />
          </div>
        )}
      </div>
    </main>
  );
}
