import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Globe2,
  Mail,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  PackageCheck,
  Send,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { trpc } from "@/lib/trpc";

type ServiceId = "business" | "shop" | "landing" | "portfolio";
type BudgetId = "" | "under-10000" | "10000-30000" | "over-30000" | "discuss";
type FormValues = {
  name: string;
  contact: string;
  service: ServiceId;
  budget: BudgetId;
  details: string;
  website: string;
};

const initialForm: FormValues = {
  name: "",
  contact: "",
  service: "business",
  budget: "",
  details: "",
  website: "",
};

const services = [
  {
    id: "business" as const,
    number: "01",
    title: "ব্যবসার ওয়েবসাইট",
    note: "আপনার কাজ, সেবা আর পরিচিতি—এক জায়গায়।",
    icon: Globe2,
  },
  {
    id: "shop" as const,
    number: "02",
    title: "অনলাইন স্টোর",
    note: "পণ্য সাজান, ক্রেতাকে অর্ডার করতে দিন।",
    icon: ShoppingBag,
  },
  {
    id: "landing" as const,
    number: "03",
    title: "ল্যান্ডিং পেজ",
    note: "একটি অফার, একটি লক্ষ্য—পরিষ্কারভাবে।",
    icon: MonitorSmartphone,
  },
  {
    id: "portfolio" as const,
    number: "04",
    title: "পোর্টফোলিও",
    note: "আপনার কাজকে দিন নিজের একটি ঠিকানা।",
    icon: Code2,
  },
];

const packages = [
  {
    id: "landing" as const,
    name: "শুরু",
    label: "এক পৃষ্ঠার সাইট",
    description: "নতুন উদ্যোগ, প্রচারণা বা একটি নির্দিষ্ট সেবার জন্য।",
    features: [
      "পরিচ্ছন্ন responsive design",
      "পরিষেবা / অফার উপস্থাপন",
      "যোগাযোগের সহজ পথ",
    ],
    accent: false,
  },
  {
    id: "business" as const,
    name: "ব্যবসা",
    label: "ব্যবসার ওয়েবসাইট",
    description: "নিজের ব্র্যান্ডকে অনলাইনে গুছিয়ে উপস্থাপন করুন।",
    features: [
      "একাধিক তথ্যবহুল পৃষ্ঠা",
      "সেবা ও পরিচিতি সাজানো",
      "অর্ডার / যোগাযোগ ফর্ম",
    ],
    accent: true,
  },
  {
    id: "shop" as const,
    name: "স্টোর",
    label: "অনলাইন স্টোর",
    description: "পণ্য ও অর্ডার নেওয়ার জন্য ব্যবসাভিত্তিক সাইট।",
    features: [
      "পণ্যভিত্তিক পৃষ্ঠা",
      "অর্ডার নেওয়ার প্রবাহ",
      "মোবাইল-উপযোগী অভিজ্ঞতা",
    ],
    accent: false,
  },
];

const faqs = [
  {
    question: "কাজ শুরু করতে কী কী তথ্য লাগবে?",
    answer:
      "আপনার ব্যবসা বা আইডিয়া, সাইটে কী কী দরকার এবং পছন্দের উদাহরণ জানালেই শুরু করা যায়। অর্ডার ফর্মে যতটুকু জানেন লিখুন—বাকি বিষয় কথা বলে গুছিয়ে নেব।",
  },
  {
    question: "ওয়েবসাইট তৈরির খরচ কত?",
    answer:
      "প্রতিটি কাজের পৃষ্ঠা, ফিচার ও প্রয়োজন আলাদা। তাই আগে আপনার চাহিদা বুঝে প্রস্তাব ও চূড়ান্ত মূল্য জানানো হবে; এখানে কোনো নির্দিষ্ট মূল্য ধরে নেওয়া হয়নি।",
  },
  {
    question: "কীভাবে অর্ডার বা কথা বলব?",
    answer:
      "ফর্মে আপনার যোগাযোগের তথ্য ও প্রকল্পের কথা পাঠান। চাইলে নিচের ফোন, ইমেইল বা WhatsApp-এ সরাসরি যোগাযোগ করতে পারেন।",
  },
];

export default function Home() {
  const [form, setForm] = useState<FormValues>(initialForm);
  const [completed, setCompleted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const submitOrder = trpc.order.submit.useMutation({
    onSuccess: () => {
      setCompleted(true);
      setForm(initialForm);
    },
  });

  const choosePackage = (service: ServiceId) => {
    setForm(current => ({ ...current, service }));
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCompleted(false);
    submitOrder.mutate({
      name: form.name,
      contact: form.contact,
      service: form.service,
      budget: form.budget || undefined,
      details: form.details,
      website: form.website,
    });
  };

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" /> নতুন ওয়েবসাইটের পরিকল্পনা? আমরা
        শুনছি।{" "}
        <a href="#order">
          প্রকল্পের কথা বলুন <ArrowUpRight size={14} />
        </a>
      </div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Razzak.shop হোম">
          <span className="brand-mark">
            R<span>.</span>
          </span>
          <span>
            Razzak<span className="brand-shop">.shop</span>
          </span>
        </a>
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label={mobileMenu ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
        <nav className={mobileMenu ? "main-nav is-open" : "main-nav"}>
          <a href="#services" onClick={() => setMobileMenu(false)}>
            সেবা
          </a>
          <a href="#packages" onClick={() => setMobileMenu(false)}>
            প্যাকেজ
          </a>
          <a href="#process" onClick={() => setMobileMenu(false)}>
            কাজের ধাপ
          </a>
          <a href="#contact" onClick={() => setMobileMenu(false)}>
            যোগাযোগ
          </a>
          <a
            className="nav-order"
            href="#order"
            onClick={() => setMobileMenu(false)}
          >
            অর্ডার দিন <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> আপনার ভাবনা, এবার অনলাইনে
          </div>
          <h1>
            ওয়েবসাইট হোক
            <br />
            <span>আপনার মতো।</span>
          </h1>
          <p className="hero-intro">
            ব্যবসা, অনলাইন স্টোর কিংবা নিজের কাজের জন্য—আপনার আইডিয়াকে গুছিয়ে
            দিই একটি সুন্দর, কাজের ওয়েবসাইটে।
          </p>
          <div className="hero-actions">
            <a className="button button-lime" href="#order">
              প্রকল্পের কথা বলুন <ArrowUpRight size={18} />
            </a>
            <a className="text-link" href="#services">
              কী কী বানাই <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-proof">
            <span className="proof-check">
              <Check size={14} />
            </span>
            <span>আপনার প্রয়োজন বুঝে পরিকল্পনা</span>
            <span className="proof-divider" />
            <span>বাংলায় সহজ যোগাযোগ</span>
          </div>
          <div className="founder-note">
            <span className="founder-initial">R</span>
            <span>
              <strong>Razzak</strong>
              <small>ওয়েবসাইট ডিজাইনে ১৫ বছরের অভিজ্ঞতা</small>
            </span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="ওয়েবসাইট ডিজাইনের অলংকারমূলক নমুনা"
        >
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="hero-art-note note-top">
            <span className="note-icon">
              <Sparkles size={17} />
            </span>
            <span>
              আইডিয়া থেকে
              <br />
              <b>লাইভ ওয়েবসাইটে</b>
            </span>
          </div>
          <img
            className="logo-feature-card"
            src="/razzak-shop-logo.webp"
            alt="Razzak.shop-এর কালো ও সোনালি লোগো — Shop Smart, Live Better"
          />
          <div className="browser-card">
            <div className="browser-top">
              <div className="browser-dots">
                <i />
                <i />
                <i />
              </div>
              <span>your-next-site.bd</span>
              <ArrowUpRight size={15} />
            </div>
            <div className="browser-content">
              <div className="mock-brand">
                <span className="mock-brand-mark">r.</span>
                <span>আপনার ব্র্যান্ড</span>
                <span className="mock-menu">≡</span>
              </div>
              <div className="mock-hero">
                <span className="mock-kicker">স্বাগতম, এখানে</span>
                <span className="mock-heading">
                  আপনার গল্প
                  <br />
                  শুরু হোক।
                </span>
                <span className="mock-cta">
                  আরও জানুন <ArrowRight size={12} />
                </span>
              </div>
              <div className="mock-bottom">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
          <div className="hero-art-note note-bottom">
            <span className="note-number">01</span>
            <span>
              আপনার প্রয়োজন
              <br />
              <b>আমাদের প্রথম ধাপ</b>
            </span>
          </div>
          <div className="hero-sticker">
            <span>
              made
              <br />
              for you
            </span>
            <ArrowUpRight size={19} />
          </div>
        </div>
        <a className="scroll-cue" href="#services">
          <span className="scroll-line" /> নিচে দেখুন
        </a>
      </section>

      <section className="services-section section-wrap" id="services">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> কী বানাতে চান?
            </div>
            <h2>
              আপনার কাজের জন্য
              <br />
              সঠিক ওয়েবসাইট।
            </h2>
          </div>
          <p>
            এক পৃষ্ঠার পরিচিতি থেকে অনলাইন স্টোর—আপনার লক্ষ্য শুনে উপযুক্ত
            সমাধান সাজাই।
          </p>
        </div>
        <div className="service-list">
          {services.map(service => {
            const Icon = service.icon;
            return (
              <a
                className="service-row"
                key={service.id}
                href="#order"
                onClick={() =>
                  setForm(current => ({ ...current, service: service.id }))
                }
              >
                <span className="service-number">{service.number}</span>
                <span className="service-icon">
                  <Icon size={21} strokeWidth={1.7} />
                </span>
                <span className="service-title">
                  {service.title}
                  <small>{service.note}</small>
                </span>
                <span className="service-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </a>
            );
          })}
        </div>
        <div className="services-foot">
          <span>
            <PackageCheck size={17} /> আপনার প্রয়োজন অনুযায়ী পরিকল্পনা
          </span>
          <span>
            প্রতিটি প্রজেক্ট আলাদা—চলুন কথা বলি <ArrowRight size={15} />
          </span>
        </div>
      </section>

      <section className="packages-section" id="packages">
        <div className="section-wrap">
          <div className="section-heading package-heading">
            <div>
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line" /> সহজভাবে শুরু
              </div>
              <h2>
                আপনার কাজের
                <br />
                জন্য একটি পথ।
              </h2>
            </div>
            <p>
              এগুলো কাজের ধরন বোঝার জন্য প্রাথমিক প্যাকেজ। প্রয়োজন বুঝে পরিধি ও
              চূড়ান্ত মূল্য জানানো হবে।
            </p>
          </div>
          <div className="package-grid">
            {packages.map((pack, index) => (
              <article
                className={
                  pack.accent ? "package-card package-featured" : "package-card"
                }
                key={pack.id}
              >
                <div className="package-topline">
                  <span>০{index + 1}</span>
                  {pack.accent && (
                    <span className="popular-tag">জনপ্রিয় পছন্দ</span>
                  )}
                </div>
                <div className="package-name">{pack.name}</div>
                <h3>{pack.label}</h3>
                <p>{pack.description}</p>
                <ul>
                  {pack.features.map(feature => (
                    <li key={feature}>
                      <Check size={15} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="package-price">
                  <small>মূল্য</small>
                  <strong>আলোচনা সাপেক্ষে</strong>
                  <span>চাহিদা বুঝে প্রস্তাব দেওয়া হবে</span>
                </div>
                <button
                  type="button"
                  className={
                    pack.accent
                      ? "button button-lime package-button"
                      : "button button-outline package-button"
                  }
                  onClick={() => choosePackage(pack.id)}
                >
                  এই সেবা নিয়ে কথা বলুন <ArrowUpRight size={16} />
                </button>
              </article>
            ))}
          </div>
          <p className="price-note">
            * চূড়ান্ত মূল্য নির্ভর করবে পৃষ্ঠা, ফিচার ও কাজের পরিধির ওপর।
          </p>
          <div className="hosting-capacity">
            <span>হোস্টিং / স্টোরেজ সক্ষমতা</span>
            <strong>500 MB</strong>
            <small>
              কোন প্যাকেজে কীভাবে অন্তর্ভুক্ত হবে, তা প্রস্তাবে নিশ্চিত করা হবে।
            </small>
          </div>
        </div>
      </section>

      <section className="process-section section-wrap" id="process">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> জটিল নয়, একদম সহজ
            </div>
            <h2>
              আপনার আইডিয়া থেকে
              <br />
              ওয়েবসাইট পর্যন্ত।
            </h2>
          </div>
          <p>
            প্রথম মেসেজ থেকে শেষ হ্যান্ডওভার—প্রতিটি ধাপ আপনার সঙ্গে আলোচনা
            করেই।
          </p>
        </div>
        <div className="process-grid">
          <article>
            <span className="process-num">১</span>
            <div className="process-stem" />
            <h3>আপনার কথা শুনি</h3>
            <p>কী ধরনের সাইট চান, আপনার লক্ষ্য ও প্রয়োজন জানুন।</p>
          </article>
          <article>
            <span className="process-num">২</span>
            <div className="process-stem" />
            <h3>পরিকল্পনা ও প্রস্তাব</h3>
            <p>কাজের পরিধি, সময় ও মূল্য নিয়ে পরিষ্কারভাবে কথা বলি।</p>
          </article>
          <article>
            <span className="process-num">৩</span>
            <div className="process-stem" />
            <h3>তৈরি ও পরিমার্জন</h3>
            <p>আপনার মতামত নিয়ে সাইটকে ধাপে ধাপে গুছিয়ে তুলি।</p>
          </article>
          <article>
            <span className="process-num">৪</span>
            <div className="process-stem" />
            <h3>লাইভ করার প্রস্তুতি</h3>
            <p>সবকিছু ঠিক হলে সাইট প্রকাশের পরবর্তী ধাপ বুঝিয়ে দিই।</p>
          </article>
        </div>
      </section>

      <section className="order-section" id="order">
        <div className="section-wrap order-layout">
          <div className="order-copy">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" /> এবার আপনার পালা
            </div>
            <h2>
              আপনার আইডিয়াটা
              <br />
              আমাদের বলুন।
            </h2>
            <p>
              ফর্মটা পূরণ করুন। আপনার প্রয়োজন বুঝে পরের ধাপ নিয়ে যোগাযোগ করব।
            </p>
            <div className="order-contact">
              <div className="contact-symbol">
                <MessageCircle size={20} />
              </div>
              <div>
                <span>সরাসরি কথা বলতে চান?</span>
                <a href="tel:+8801933166886">
                  +৮৮০ ১৯৩৩-১৬৬৮৮৬ <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <div className="order-contact">
              <div className="contact-symbol">
                <Mail size={20} />
              </div>
              <div>
                <span>ইমেইল করুন</span>
                <a href="mailto:Razzajkraj@gmail.com">
                  Razzajkraj@gmail.com <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
          <div className="order-form-card">
            <div className="form-card-heading">
              <div>
                <span className="form-kicker">প্রকল্প অনুরোধ</span>
                <h3>চলুন শুরু করি।</h3>
              </div>
              <span className="form-index">RZK / 01</span>
            </div>
            {completed ? (
              <div className="success-panel" role="status">
                <span className="success-icon">
                  <Check size={22} />
                </span>
                <h4>আপনার বার্তা পৌঁছেছে।</h4>
                <p>
                  প্রকল্পের কথা জানানোর জন্য ধন্যবাদ। আপনার দেওয়া যোগাযোগের তথ্য
                  ধরে আমরা পরবর্তী ধাপ নিয়ে কথা বলব।
                </p>
                <button
                  className="text-link"
                  onClick={() => setCompleted(false)}
                >
                  আরেকটি অনুরোধ পাঠান <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <form className="order-form" onSubmit={onSubmit}>
                <div className="form-two-col">
                  <label>
                    আপনার নাম <span>*</span>
                    <input
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={event =>
                        setForm({ ...form, name: event.target.value })
                      }
                      placeholder="যে নামে ডাকব"
                      autoComplete="name"
                    />
                  </label>
                  <label>
                    ফোন বা ইমেইল <span>*</span>
                    <input
                      required
                      maxLength={190}
                      value={form.contact}
                      onChange={event =>
                        setForm({ ...form, contact: event.target.value })
                      }
                      placeholder="যেখানে যোগাযোগ পাব"
                      autoComplete="email"
                    />
                  </label>
                </div>
                <div className="form-two-col">
                  <label>
                    কী ধরনের ওয়েবসাইট? <span>*</span>
                    <span className="select-wrap">
                      <select
                        value={form.service}
                        onChange={event =>
                          setForm({
                            ...form,
                            service: event.target.value as ServiceId,
                          })
                        }
                      >
                        <option value="business">ব্যবসার ওয়েবসাইট</option>
                        <option value="shop">অনলাইন স্টোর</option>
                        <option value="landing">ল্যান্ডিং পেজ</option>
                        <option value="portfolio">পোর্টফোলিও</option>
                      </select>
                      <ChevronDown size={16} />
                    </span>
                  </label>
                  <label>
                    আপনার বাজেট <small>(ঐচ্ছিক)</small>
                    <span className="select-wrap">
                      <select
                        value={form.budget}
                        onChange={event =>
                          setForm({
                            ...form,
                            budget: event.target.value as BudgetId,
                          })
                        }
                      >
                        <option value="">এখনো ঠিক করিনি</option>
                        <option value="under-10000">৳১০,০০০-এর কম</option>
                        <option value="10000-30000">৳১০,০০০–৳৩০,০০০</option>
                        <option value="over-30000">৳৩০,০০০-এর বেশি</option>
                        <option value="discuss">কথা বলে ঠিক করতে চাই</option>
                      </select>
                      <ChevronDown size={16} />
                    </span>
                  </label>
                </div>
                <label>
                  আপনার প্রকল্পের কথা <span>*</span>
                  <textarea
                    required
                    minLength={10}
                    maxLength={3000}
                    value={form.details}
                    onChange={event =>
                      setForm({ ...form, details: event.target.value })
                    }
                    placeholder="আপনার ব্যবসা বা আইডিয়া, সাইটে কী কী দরকার—যতটুকু জানেন লিখুন।"
                    rows={4}
                  />
                </label>
                <label className="honeypot" aria-hidden="true">
                  Website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={event =>
                      setForm({ ...form, website: event.target.value })
                    }
                  />
                </label>
                {submitOrder.isError && (
                  <div className="form-error" role="alert">
                    বার্তাটি পাঠানো যায়নি। একটু পরে আবার চেষ্টা করুন, অথবা
                    ফোন/ইমেইলে যোগাযোগ করুন।
                  </div>
                )}
                <div className="form-submit-row">
                  <span>
                    আপনার তথ্য শুধু এই অনুরোধে যোগাযোগের জন্য ব্যবহৃত হবে।
                  </span>
                  <button
                    className="button button-lime"
                    type="submit"
                    disabled={submitOrder.isPending}
                  >
                    {submitOrder.isPending ? (
                      "পাঠানো হচ্ছে…"
                    ) : (
                      <>
                        অনুরোধ পাঠান <Send size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="faq-section section-wrap">
        <div className="faq-intro">
          <div className="eyebrow">
            <span className="eyebrow-line" /> কিছু প্রশ্ন
          </div>
          <h2>জানতে চান?</h2>
          <p>শুরু করার আগে জেনে নিতে পারেন।</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article
              className={openFaq === index ? "faq-item is-open" : "faq-item"}
              key={faq.question}
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                aria-expanded={openFaq === index}
              >
                <span>{faq.question}</span>
                <span className="faq-toggle">
                  {openFaq === index ? "−" : "+"}
                </span>
              </button>
              {openFaq === index && <p>{faq.answer}</p>}
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-top">
          <a className="brand brand-footer" href="#top">
            <span className="brand-mark">
              R<span>.</span>
            </span>
            <span>
              Razzak<span className="brand-shop">.shop</span>
            </span>
          </a>
          <p>আপনার আইডিয়া। আপনার ওয়েবসাইট।</p>
          <a className="footer-cta" href="#order">
            কথা শুরু করুন <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Razzak.shop</span>
          <div>
            <a href="tel:+8801933166886">ফোন</a>
            <a
              href="https://wa.me/8801933166886"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a href="mailto:Razzajkraj@gmail.com">ইমেইল</a>
            <a href="/admin" className="admin-link">
              অ্যাডমিন
            </a>
          </div>
          <span>বাংলাদেশ থেকে, আপনার জন্য।</span>
        </div>
      </footer>
    </main>
  );
}
