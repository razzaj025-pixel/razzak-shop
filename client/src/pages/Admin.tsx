import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, LogOut, RefreshCw } from "lucide-react";
import { trpc } from "@/lib/trpc";

const serviceNames: Record<string, string> = {
  business: "ব্যবসার ওয়েবসাইট",
  shop: "অনলাইন স্টোর",
  landing: "ল্যান্ডিং পেজ",
  portfolio: "পোর্টফোলিও",
};
const budgetNames: Record<string, string> = {
  "under-10000": "৳১০,০০০-এর কম",
  "10000-30000": "৳১০,০০০–৳৩০,০০০",
  "over-30000": "৳৩০,০০০-এর বেশি",
  discuss: "কথা বলে ঠিক করবেন",
};

export default function Admin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const adminQuery = trpc.admin.me.useQuery(undefined, { retry: false });
  const ordersQuery = trpc.admin.orders.useQuery(undefined, {
    enabled: adminQuery.data?.authenticated === true,
    retry: false,
  });
  const login = trpc.admin.login.useMutation({
    onSuccess: async () => {
      setPassword("");
      setLoginError("");
      await adminQuery.refetch();
      await ordersQuery.refetch();
    },
    onError: error =>
      setLoginError(error.message || "লগইন করা যায়নি। আবার চেষ্টা করুন।"),
  });
  const logout = trpc.admin.logout.useMutation({
    onSuccess: async () => {
      await adminQuery.refetch();
    },
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginError("");
    login.mutate({ email, password });
  };
  const isAuthenticated = adminQuery.data?.authenticated === true;

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <a className="brand" href="/">
          <span className="brand-mark">
            R<span>.</span>
          </span>
          <span>
            Razzak<span className="brand-shop">.shop</span>
          </span>
        </a>
        <a className="text-link" href="/">
          <ArrowLeft size={15} /> সাইটে ফিরে যান
        </a>
      </header>
      <main className="admin-main">
        <div className="eyebrow">
          <span className="eyebrow-line" /> RAZZAK.SHOP / ADMIN
        </div>
        <h1>{isAuthenticated ? "অর্ডার ড্যাশবোর্ড" : "অ্যাডমিন লগইন"}</h1>
        <p className="admin-lead">
          {isAuthenticated
            ? `লগইন: ${adminQuery.data?.email ?? ""}`
            : "অর্ডার অনুরোধ দেখতে আপনার অ্যাডমিন অ্যাকাউন্ট দিয়ে প্রবেশ করুন।"}
        </p>

        {adminQuery.isLoading && (
          <div className="admin-panel admin-loading">
            লগইন অবস্থা যাচাই হচ্ছে…
          </div>
        )}
        {adminQuery.isError && (
          <div className="admin-panel admin-alert">
            অ্যাডমিন সেবা পাওয়া যাচ্ছে না। পৃষ্ঠা রিফ্রেশ করে আবার চেষ্টা করুন।
          </div>
        )}

        {!adminQuery.isLoading && !adminQuery.isError && !isAuthenticated && (
          <div className="admin-login-wrap">
            <section className="admin-panel">
              <h2>নিরাপদ প্রবেশ</h2>
              {loginError && (
                <div className="admin-alert" role="alert">
                  {loginError}
                </div>
              )}
              <form className="admin-form" onSubmit={submit}>
                <label>
                  অ্যাডমিন ইমেইল
                  <input
                    type="email"
                    autoComplete="username"
                    required
                    maxLength={320}
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    placeholder="আপনার অ্যাডমিন ইমেইল"
                  />
                </label>
                <label>
                  পাসওয়ার্ড
                  <input
                    type="password"
                    autoComplete="current-password"
                    required
                    maxLength={200}
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    placeholder="পাসওয়ার্ড"
                  />
                </label>
                <button
                  type="submit"
                  className="button button-lime"
                  disabled={login.isPending}
                >
                  {login.isPending ? (
                    "যাচাই হচ্ছে…"
                  ) : (
                    <>
                      লগইন করুন <ArrowUpRight size={16} />
                    </>
                  )}
                </button>
              </form>
            </section>
          </div>
        )}

        {isAuthenticated && (
          <>
            <div className="admin-toolbar">
              <p>সর্বশেষ ১০০টি অনুরোধ · নতুন অনুরোধ সবার আগে</p>
              <div>
                <button
                  className="button button-small"
                  onClick={() => ordersQuery.refetch()}
                  disabled={ordersQuery.isFetching}
                >
                  <RefreshCw size={14} /> রিফ্রেশ
                </button>{" "}
                <button
                  className="button button-small"
                  onClick={() => logout.mutate()}
                  disabled={logout.isPending}
                >
                  <LogOut size={14} /> লগআউট
                </button>
              </div>
            </div>
            {ordersQuery.isLoading ? (
              <div className="admin-panel admin-loading">অর্ডার লোড হচ্ছে…</div>
            ) : ordersQuery.isError ? (
              <div className="admin-panel admin-alert">
                অর্ডার তালিকা লোড হয়নি। আবার চেষ্টা করুন।
              </div>
            ) : (
              <div className="order-table-wrap">
                <table className="order-table">
                  <thead>
                    <tr>
                      <th>গ্রাহক</th>
                      <th>যোগাযোগ</th>
                      <th>সেবা</th>
                      <th>বাজেট</th>
                      <th>প্রকল্পের বিবরণ</th>
                      <th>তারিখ</th>
                      <th>অবস্থা</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ordersQuery.data?.length ? (
                      ordersQuery.data.map(order => (
                        <tr key={order.id}>
                          <td>
                            {order.name}
                            <small>#{order.id}</small>
                          </td>
                          <td>
                            <a href={`mailto:${order.contact}`}>
                              {order.contact}
                            </a>
                          </td>
                          <td>
                            {serviceNames[order.service] ?? order.service}
                          </td>
                          <td>
                            {order.budget
                              ? (budgetNames[order.budget] ?? order.budget)
                              : "উল্লেখ নেই"}
                          </td>
                          <td className="order-details">{order.details}</td>
                          <td>
                            {new Date(order.createdAt).toLocaleString("bn-BD", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </td>
                          <td>
                            <span className="status-pill">
                              {order.status === "new" ? "নতুন" : order.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7}>
                          <div className="admin-empty">
                            এখনো কোনো অর্ডার আসেনি। নতুন অনুরোধ এলে এখানে দেখা
                            যাবে।
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
      <footer className="site-footer">
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Razzak.shop</span>
          <a href="mailto:Razzajkraj@gmail.com">
            সহায়তা চাই? Razzajkraj@gmail.com
          </a>
        </div>
      </footer>
    </div>
  );
}
