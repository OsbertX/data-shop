"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, CircleHelp, Clock3, Menu, MessageCircle, ShieldCheck, Smartphone, Wifi, X, Zap } from "lucide-react";

type Network = "MTN" | "Telecel" | "AT";
type Bundle = { id: string; size: string; validity: string; price: number; popular?: boolean };

const networks: { id: Network; name: string; short: string; color: string; description: string }[] = [
  { id: "MTN", name: "MTN Ghana", short: "MTN", color: "#f5c400", description: "Everywhere you go" },
  { id: "Telecel", name: "Telecel Ghana", short: "telecel", color: "#e62b35", description: "Powering your connections" },
  { id: "AT", name: "AT Ghana", short: "AT", color: "#0878c9", description: "The smart choice" }
];

// Demo catalogue only. Replace these values with verified supplier prices before accepting orders.
const catalogue: Record<Network, Bundle[]> = {
  MTN: [
    { id: "m1", size: "1 GB", validity: "90 days", price: 0 },
    { id: "m2", size: "2 GB", validity: "90 days", price: 0 },
    { id: "m3", size: "3 GB", validity: "90 days", price: 0 },
    { id: "m5", size: "5 GB", validity: "90 days", price: 0, popular: true },
    { id: "m10", size: "10 GB", validity: "90 days", price: 0 },
    { id: "m20", size: "20 GB", validity: "90 days", price: 0 }
  ],
  Telecel: [
    { id: "t1", size: "1 GB", validity: "30 days", price: 0 },
    { id: "t2", size: "2 GB", validity: "30 days", price: 0 },
    { id: "t5", size: "5 GB", validity: "30 days", price: 0, popular: true },
    { id: "t10", size: "10 GB", validity: "30 days", price: 0 },
    { id: "t15", size: "15 GB", validity: "30 days", price: 0 },
    { id: "t20", size: "20 GB", validity: "30 days", price: 0 }
  ],
  AT: [
    { id: "a1", size: "1 GB", validity: "30 days", price: 0 },
    { id: "a2", size: "2 GB", validity: "30 days", price: 0 },
    { id: "a5", size: "5 GB", validity: "30 days", price: 0, popular: true },
    { id: "a10", size: "10 GB", validity: "30 days", price: 0 },
    { id: "a15", size: "15 GB", validity: "30 days", price: 0 },
    { id: "a20", size: "20 GB", validity: "30 days", price: 0 }
  ]
};

export default function Home() {
  const [network, setNetwork] = useState<Network>("MTN");
  const [selected, setSelected] = useState<string>("m5");
  const [phone, setPhone] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const bundles = catalogue[network];
  const chosen = useMemo(() => bundles.find((bundle) => bundle.id === selected) ?? bundles[0], [bundles, selected]);

  function chooseNetwork(value: Network) {
    setNetwork(value);
    setSelected(catalogue[value].find((bundle) => bundle.popular)?.id ?? catalogue[value][0].id);
  }

  function continueCheckout() {
    if (!/^0\d{9}$/.test(phone.replace(/\s/g, ""))) {
      setNotice("Enter a valid 10-digit Ghana phone number.");
      return;
    }
    setNotice("Demo mode: checkout is not connected to a payment provider yet.");
  }

  return (
    <main>
      <div className="announcement"><Zap size={14} fill="currentColor" /> Fast, simple data bundles for your everyday connection</div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Data Shop home"><span className="brand-mark"><Wifi size={22} /></span><span>DATA<span className="brand-accent">SHOP</span><small>GHANA</small></span></a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#bundles" onClick={() => setMenuOpen(false)}>Buy data</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#support" onClick={() => setMenuOpen(false)}>Support</a>
        </nav>
        <a className="header-cta" href="#bundles">Shop bundles <ArrowRight size={16} /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> YOUR DATA, JUST A FEW CLICKS AWAY</div>
          <h1>Stay connected.<br /><span>Go further.</span></h1>
          <p>Get the data you need without the hassle. Choose your network, pick a bundle and you are one step closer to staying connected.</p>
          <div className="hero-actions"><a className="button button-primary" href="#bundles">Explore bundles <ArrowRight size={17} /></a><a className="text-link" href="#how-it-works">How it works <ArrowRight size={15} /></a></div>
          <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={18} /></div><span><strong>Simple and secure</strong><small>A straightforward way to shop for data</small></span></div>
        </div>
        <div className="hero-art" aria-label="Mobile data illustration">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="signal signal-one">✦</div><div className="signal signal-two">✳</div>
          <div className="phone-card"><div className="phone-speaker" /><div className="phone-screen"><div className="screen-top"><span>DATA SHOP</span><Wifi size={17} /></div><div className="screen-label">YOUR CONNECTION</div><div className="screen-gb">5<span>GB</span></div><div className="screen-progress"><i /></div><div className="screen-foot"><span>DATA BUNDLE</span><strong>READY TO GO</strong></div></div></div>
          <div className="floating-chip chip-top"><span className="chip-check"><Check size={14} /></span> Easy bundle selection</div>
          <div className="floating-chip chip-bottom"><span className="chip-wifi"><Wifi size={17} /></span><span><strong>Stay online</strong><small>Wherever life takes you</small></span></div>
        </div>
      </section>

      <section className="trust-strip"><div><ShieldCheck /><span><strong>Secure experience</strong><small>Your details stay protected</small></span></div><div><Zap /><span><strong>Simple ordering</strong><small>A few steps to get started</small></span></div><div><Clock3 /><span><strong>Convenient access</strong><small>Shop whenever you need</small></span></div></section>

      <section className="shop-section" id="bundles">
        <div className="section-heading"><div><div className="eyebrow">FIND YOUR PERFECT BUNDLE</div><h2>What network are you on?</h2><p>Select your network to explore available data bundles.</p></div><span className="catalogue-note">Catalogue preview</span></div>
        <div className="network-grid">
          {networks.map((item) => <button key={item.id} className={network === item.id ? "network-card active" : "network-card"} onClick={() => chooseNetwork(item.id)} style={{ "--network-color": item.color } as React.CSSProperties}><span className="network-logo">{item.short}</span><span className="network-info"><strong>{item.name}</strong><small>{item.description}</small></span><span className="network-arrow"><ArrowRight size={17} /></span></button>)}
        </div>
        <div className="bundle-panel">
          <div className="bundle-panel-head"><div><span className="selected-network-dot" style={{ background: networks.find((item) => item.id === network)?.color }} /><h3>{network === "AT" ? "AT Ghana" : network + " Ghana"} bundles</h3></div><span className="bundle-count">{bundles.length} bundle options</span></div>
          <div className="bundle-grid">
            {bundles.map((bundle) => <button key={bundle.id} className={selected === bundle.id ? "bundle-card selected" : "bundle-card"} onClick={() => setSelected(bundle.id)}><span className="bundle-top">{bundle.popular && <span className="popular-tag">POPULAR</span>}<span className="radio-dot">{selected === bundle.id && <i />}</span></span><strong className="bundle-size">{bundle.size}</strong><span className="bundle-validity">{bundle.validity} validity</span><span className="bundle-price">Price to be configured</span></button>)}
          </div>
          <div className="selection-footer"><div className="selection-summary"><span>Selected bundle</span><strong>{network} · {chosen.size}</strong><small>Final price will appear when the catalogue is configured.</small></div><button className="button button-dark" onClick={() => { setNotice(""); setCheckoutOpen(true); }}>Continue <ArrowRight size={17} /></button></div>
        </div>
        <p className="demo-disclaimer"><CircleHelp size={15} /> This is a development preview. Bundle prices, delivery and payments are not live yet.</p>
      </section>

      <section className="how-section" id="how-it-works"><div className="section-heading centered"><div className="eyebrow">A SIMPLE PROCESS</div><h2>Get connected in 3 steps</h2><p>We are keeping the experience clear and easy from start to finish.</p></div><div className="steps-grid"><div className="step-card"><span className="step-number">01</span><div className="step-icon"><Smartphone /></div><h3>Choose your network</h3><p>Select the mobile network you want to receive your data on.</p></div><div className="step-card"><span className="step-number">02</span><div className="step-icon"><Wifi /></div><h3>Pick a data bundle</h3><p>Browse the available options and select the bundle that suits you.</p></div><div className="step-card"><span className="step-number">03</span><div className="step-icon"><Check /></div><h3>Confirm your order</h3><p>Enter the recipient number and review your order details.</p></div></div></section>

      <section className="support-banner" id="support"><div className="support-icon"><MessageCircle /></div><div><span className="eyebrow">WE ARE HERE TO HELP</span><h2>Need a hand?</h2><p>Our support contact details will be added before launch.</p></div><span className="support-coming">Support details coming soon</span></section>
      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><Wifi size={20} /></span><span>DATA<span className="brand-accent">SHOP</span><small>GHANA</small></span></a><span>© {new Date().getFullYear()} DATA SHOP. All rights reserved.</span><a href="#bundles">Back to top ↑</a></footer>

      {checkoutOpen && <div className="modal-backdrop" onClick={() => setCheckoutOpen(false)}><section className="checkout-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout"><X /></button><span className="eyebrow">ORDER PREVIEW</span><h2>Almost there.</h2><p className="modal-intro">Enter the number that should receive your data bundle.</p><div className="order-summary"><span>Selected bundle</span><strong>{network} · {chosen.size}</strong><small>{chosen.validity} validity · Price not configured</small></div><label htmlFor="phone">Recipient phone number</label><input id="phone" value={phone} onChange={(event) => { setPhone(event.target.value); setNotice(""); }} placeholder="024 000 0000" inputMode="numeric" maxLength={10} /><p className="input-hint">Enter a 10-digit Ghana mobile number.</p>{notice && <p className="notice">{notice}</p>}<button className="button button-dark modal-submit" onClick={continueCheckout}>Review order <ArrowRight size={17} /></button><p className="modal-footnote"><ShieldCheck size={14} /> Demo only — no payment will be collected.</p></section></div>}
    </main>
  );
}