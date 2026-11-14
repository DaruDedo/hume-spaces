'use client';

import { useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { checkPayment, saveCheckoutDraft, startPayment } from '@/app/commerce-actions';
import { checkoutFields, type CheckoutDraft, type CheckoutField } from '@/lib/commerce/checkout-fields';
import RowSelect from './RowSelect';
import { deliveryCities, deliveryRegions, type DeliveryRegion } from '@/lib/commerce/india-delivery';
import { rupees } from '@/lib/commerce/shared';

const subscribeToHydration = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export default function CheckoutForm({ id, draft, total, pending, ready }: {
  id: string; draft: CheckoutDraft; total: number; pending: boolean; ready: boolean;
}) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const hydrated = useSyncExternalStore(subscribeToHydration, clientReady, serverReady);
  const [gstBilling, setGstBilling] = useState(draft.gstBillingRequested === 'yes');
  const [restoreGst, setRestoreGst] = useState(true);
  const initialRegion = deliveryRegions.find(state => state === draft.state) ?? '';
  const [region, setRegion] = useState<DeliveryRegion | ''>(initialRegion);
  const [city, setCity] = useState(initialRegion ? draft.city ?? '' : '');
  const [addedCity, setAddedCity] = useState(initialRegion && draft.city && !deliveryCities[initialRegion].includes(draft.city) ? draft.city : '');
  const [saveStatus, setSaveStatus] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const requests = useRef<Promise<unknown>>(Promise.resolve());
  const lastSaved = useRef(JSON.stringify(draft));
  const newest = useRef(0);
  const lastField = useRef<CheckoutField>('name');
  const cities = region ? [...deliveryCities[region], ...(addedCity ? [addedCity] : [])].sort((a, b) => a.localeCompare(b, 'en')) : [];

  function save(field: CheckoutField, overrides: Record<string, string> = {}, removeGst = false) {
    if (pending || !formRef.current) return requests.current;
    lastField.current = field;
    const form = new FormData(formRef.current);
    const snapshot: Record<string, string> = {};
    for (const key of Object.keys(checkoutFields)) {
      const value = overrides[key] ?? form.get(key);
      if (typeof value === 'string' && value.trim()) snapshot[key] = value.trim();
    }
    if (removeGst) {
      for (const key of ['gstBillingRequested', 'gstin', 'businessName', 'billingAddress']) delete snapshot[key];
    }
    const serial = JSON.stringify(snapshot);
    const revision = ++newest.current;
    requests.current = requests.current.then(async () => {
      if (serial === lastSaved.current) return;
      const saved = await saveCheckoutDraft(id, snapshot, field).catch(() => false);
      if (saved) lastSaved.current = serial;
      if (revision === newest.current) setSaveStatus(saved ? 'Progress saved on this checkout.' : 'Progress could not be saved. Your entries are still here.');
    });
    return requests.current;
  }

  async function run(action: () => Promise<{ url?: string; error?: string }>) {
    setBusy(true);
    setMessage('');
    try {
      const result = await action();
      if (result.url) window.location.assign(result.url);
      else setMessage(result.error ?? 'Please try again.');
    } catch {
      setMessage('Please try again.');
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    void run(async () => {
      await save(lastField.current);
      return startPayment(id, form);
    });
  }

  return <>
    <form ref={formRef} method="post" className="commerce-form checkout-form" onSubmit={submit} onBlur={event => {
      const target = event.target;
      if ((target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) && Object.hasOwn(checkoutFields, target.name)) {
        void save(target.name as CheckoutField);
      }
    }}>
      <input type="hidden" name="total" value={total} />
      {!pending && <fieldset className="checkout-delivery">
        <legend><span aria-hidden="true">01</span> Contact and delivery</legend>
        <p className="checkout-form-note">Enter the recipient’s details and where we should deliver the order.</p>
        <p className="checkout-form-note">We save your progress as you complete each field so you can return on this browser. Our staff can see your checkout details to help if needed.</p>
        <p role="status" className="checkout-form-note">{saveStatus}</p>
        <div className="commerce-fields">
          <label className="checkout-wide">Full name
            <input name="name" defaultValue={draft.name} autoComplete="name" placeholder="Name of the recipient" minLength={2} maxLength={100} required />
          </label>
          <label>Email
            <input name="email" defaultValue={draft.email} type="email" autoComplete="email" placeholder="you@example.com" maxLength={200} required />
          </label>
          <label>Phone number
            <input name="phone" defaultValue={draft.phone} type="tel" autoComplete="tel" placeholder="+91 98765 43210" maxLength={18} required />
          </label>
          <label className="checkout-wide checkout-address">Delivery address
            <textarea name="address" defaultValue={draft.address} autoComplete="street-address" placeholder="House or flat number, street and locality" rows={2}
              minLength={5} maxLength={250} required />
          </label>
          <label className="checkout-wide">State or union territory
            <RowSelect name="state" required value={region} searchPlaceholder="Search states and union territories" onValueChange={value => {
              setRegion(value as DeliveryRegion);
              setCity('');
              setAddedCity('');
              void save('state', { state: value, city: '' });
            }}>
              <option value="">Choose a state or union territory</option>
              {deliveryRegions.map(state => <option key={state} value={state}>{state}</option>)}
            </RowSelect>
          </label>
          <label>City or district
            <RowSelect key={region} name="city" required disabled={!region} value={city} onValueChange={value => {
              setCity(value);
              void save('city', { city: value });
            }} resultLimit={60}
              searchPlaceholder="Search or type your city" onAddOption={value => {
                setAddedCity(value);
                setCity(value);
                void save('city', { city: value });
              }}>
              <option value="">{region ? 'Choose or add your city' : 'Choose your state first'}</option>
              {cities.map(place => <option key={place} value={place}>{place}</option>)}
            </RowSelect>
          </label>
          <label>PIN code
            <input name="pin" defaultValue={draft.pin} inputMode="numeric" autoComplete="postal-code" placeholder="6-digit PIN code"
              pattern="[1-9][0-9]{5}" maxLength={6} required />
          </label>
        </div>
      </fieldset>}
      {!pending && <>
        <button type="button" className="checkout-gst-toggle" aria-expanded={gstBilling} aria-controls="gst-billing-fields" onClick={() => {
          setGstBilling(!gstBilling);
          if (gstBilling) setRestoreGst(false);
          void save('gstBillingRequested', { gstBillingRequested: 'yes' }, gstBilling);
        }}>
          <span>{gstBilling ? 'Remove GST billing details' : 'Add GST billing details'} <small>Optional</small></span>
          <span aria-hidden="true">{gstBilling ? '−' : '+'}</span>
        </button>
        {gstBilling && <fieldset id="gst-billing-fields" className="commerce-panel">
          <legend>GST billing details</legend>
          <input type="hidden" name="gstBillingRequested" value="yes" />
          <div className="commerce-fields">
            <label>GSTIN<input name="gstin" defaultValue={restoreGst ? draft.gstin : undefined} minLength={15} maxLength={15} autoCapitalize="characters" required /></label>
            <label>Registered business name<input name="businessName" defaultValue={restoreGst ? draft.businessName : undefined} autoComplete="organization" maxLength={150} required /></label>
            <label>Registered billing address<input name="billingAddress" defaultValue={restoreGst ? draft.billingAddress : undefined} maxLength={250} required /></label>
          </div>
          <p>After payment is confirmed, you can download your GST invoice from the order page when it’s ready.</p>
        </fieldset>}
      </>}
      {pending && <p>If you requested GST billing, your invoice will be available from the confirmed order page when it’s ready.</p>}
      <section className="checkout-payment" aria-label="Payment">
        <div>
          <strong>{!pending && <span aria-hidden="true">02</span>} Secure payment</strong>
          <p className="checkout-form-note">{ready ? 'Pay online to confirm your order. Cash on delivery is unavailable.' : 'Online payment is currently unavailable.'}</p>
        </div>
        <div className="commerce-actions">
          <button className="button" disabled={!hydrated || busy || !ready}>{pending ? 'Resume payment' : 'Continue to payment'}
            {ready && <span>{rupees(total)}</span>}
          </button>
          {pending && <button type="button" className="text-link dark" disabled={busy} onClick={() => run(() => checkPayment(id))}>Check payment status</button>}
        </div>
      </section>
    </form>
    <p role="status">{message}</p>
  </>;
}
