
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Order = {
  id: string;
  customer_name: string;
  phone: string;
  flavour: string;
  quantity: number;
  status: "new" | "packed" | "shipped";
  created_at: string;
};

const FLAVOURS = ["Sunset Orange", "Berry Blast", "Lime Riot"];

export default function AdminDashboard() {
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [todayOrders, setTodayOrders] = useState(0);
  const [orderDates, setOrderDates] = useState<Record<string, string>>({});

  // Load orders from API
  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/orders", {
        method: "GET",
        cache: "no-store",
      });

      const text = await response.text();

      if (!text) {
        throw new Error("Orders API returned an empty response.");
      }

      let result;

      try {
        result = JSON.parse(text);
      } catch {
        throw new Error("Orders API returned invalid JSON.");
      }

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error(result.message || "Unable to load orders.");
      }

      const orderList = Array.isArray(result)
        ? result
        : result.orders || result.data || [];

      if (!Array.isArray(orderList)) {
        throw new Error("Invalid orders data received.");
      }

      setOrders(orderList);
    } catch (err) {
      console.error("LOAD ORDERS ERROR:", err);
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Calculate dates only after the component mounts
  useEffect(() => {
    const today = new Date().toDateString();

    const count = orders.filter((order) => {
      return (
        new Date(order.created_at).toDateString() === today
      );
    }).length;

    setTodayOrders(count);

    const dates: Record<string, string> = {};

    orders.forEach((order) => {
      dates[order.id] = new Date(
        order.created_at
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    });

    setOrderDates(dates);
  }, [orders]);

  // Update order status
  const updateStatus = async (
    id: string,
    status: Order["status"]
  ) => {
    try {
      setUpdatingId(id);
      setError("");

      const response = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const text = await response.text();

      if (!text) {
        throw new Error("Status API returned an empty response.");
      }

      let result;

      try {
        result = JSON.parse(text);
      } catch {
        throw new Error("Status API returned invalid JSON.");
      }

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error(result.message || "Status update failed.");
      }

      await loadOrders();
    } catch (err) {
      console.error("UPDATE STATUS ERROR:", err);
      setError(
        err instanceof Error ? err.message : "Unable to update status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const totalOrders = orders.length;

  const totalItems = orders.reduce(
    (total, order) => total + Number(order.quantity || 0),
    0
  );

  const flavourCounts = FLAVOURS.map((flavour) => ({
    name: flavour,
    count: orders
      .filter((order) => order.flavour === flavour)
      .reduce((total, order) => total + Number(order.quantity || 0), 0),
  }));

  const bestFlavour = [...flavourCounts].sort(
    (a, b) => b.count - a.count
  )[0];

  const newOrders = orders.filter(
    (order) => order.status === "new"
  ).length;

  const packedOrders = orders.filter(
    (order) => order.status === "packed"
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "shipped"
  ).length;

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">F</span>
          <div>
            <h2>FIZZORA</h2>
            <small>ADMIN STUDIO</small>
          </div>
        </div>

        <div className="side-label">WORKSPACE</div>

        <button className="nav-item active">
          <span>▦</span> Dashboard
        </button>

        <button
          className="nav-item"
          onClick={() =>
            document.getElementById("orders")?.scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          <span>▤</span> Orders
        </button>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">F</div>
            <div>
              <strong>FIZZORA Admin</strong>
              <small>Administrator</small>
            </div>
          </div>

          <button
            className="logout"
            onClick={() => router.push("/admin/login")}
          >
            ↗ Logout
          </button>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">FIZZORA / MANAGEMENT</span>
            <h1>Dashboard</h1>
          </div>

          <button className="refresh" onClick={loadOrders}>
            ↻ Refresh data
          </button>
        </header>

        <section className="welcome">
          <div>
            <span className="welcome-tag">YOUR BRAND AT A GLANCE</span>
            <h2>Good things are <span>brewing.</span></h2>
            <p>
              Here's what's happening with your FIZZORA orders today.
            </p>
          </div>

          <div className="welcome-art">
            <span>F</span>
            <small>POP YOUR MOOD.</small>
          </div>
        </section>

        {error && (
          <div className="error-message">
            <strong>Something went wrong:</strong> {error}
          </div>
        )}

        <section className="stats-grid">
          <article className="stat-card">
            <div className="stat-top">
              <span>Total Orders</span>
              <span className="stat-icon orange">▤</span>
            </div>
            <h2>{loading ? "—" : totalOrders}</h2>
            <p>All customer orders</p>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>Orders Today</span>
              <span className="stat-icon pink">◷</span>
            </div>
            <h2>{loading ? "—" : todayOrders}</h2>
            <p>Received today</p>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>Total Items</span>
              <span className="stat-icon purple">▣</span>
            </div>
            <h2>{loading ? "—" : totalItems}</h2>
            <p>Total quantity ordered</p>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>Best Flavour</span>
              <span className="stat-icon green">✦</span>
            </div>
            <h2 className="best-flavour">
              {loading ? "—" : bestFlavour?.count ? bestFlavour.name : "—"}
            </h2>
            <p>
              {loading
                ? "Loading..."
                : bestFlavour?.count
                  ? `${bestFlavour.count} items ordered`
                  : "No orders yet"}
            </p>
          </article>
        </section>

        <section className="overview-grid">
          <article className="overview-card">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ORDER OVERVIEW</span>
                <h3>Order status</h3>
              </div>
              <span className="live-dot">LIVE</span>
            </div>

            <div className="status-list">
              <div className="status-row">
                <span className="status-name">
                  <i className="dot new-dot"></i> New orders
                </span>
                <strong>{loading ? "—" : newOrders}</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill new-fill"
                  style={{
                    width: `${totalOrders ? (newOrders / totalOrders) * 100 : 0}%`,
                  }}
                />
              </div>

              <div className="status-row">
                <span className="status-name">
                  <i className="dot packed-dot"></i> Packed orders
                </span>
                <strong>{loading ? "—" : packedOrders}</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill packed-fill"
                  style={{
                    width: `${totalOrders ? (packedOrders / totalOrders) * 100 : 0}%`,
                  }}
                />
              </div>

              <div className="status-row">
                <span className="status-name">
                  <i className="dot shipped-dot"></i> Shipped orders
                </span>
                <strong>{loading ? "—" : shippedOrders}</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill shipped-fill"
                  style={{
                    width: `${totalOrders ? (shippedOrders / totalOrders) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </article>

          <article className="overview-card flavour-card">
            <span className="eyebrow">CUSTOMER FAVOURITES</span>
            <h3>Flavour leaderboard</h3>

            {flavourCounts
              .sort((a, b) => b.count - a.count)
              .map((flavour, index) => (
                <div className="flavour-row" key={flavour.name}>
                  <span className="rank">0{index + 1}</span>
                  <span className="flavour-name">{flavour.name}</span>
                  <strong>{loading ? "—" : flavour.count}</strong>
                </div>
              ))}
          </article>
        </section>

        <section className="orders-section" id="orders">
          <div className="orders-heading">
            <div>
              <span className="eyebrow">CUSTOMER MANAGEMENT</span>
              <h3>Recent orders</h3>
              <p>Manage and track your customer orders.</p>
            </div>

            <span className="order-count">
              {totalOrders} TOTAL
            </span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ORDER ID</th>
                  <th>CUSTOMER</th>
                  <th>PHONE</th>
                  <th>FLAVOUR</th>
                  <th>QTY</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>UPDATE</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} className="empty-state">
                      Loading orders...
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="empty-state">
                      <span className="empty-icon">✦</span>
                      <strong>No orders yet</strong>
                      <p>Your customer orders will appear here.</p>
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id}>
                      <td className="order-id">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </td>

                      <td className="customer-name">
                        {order.customer_name}
                      </td>

                      <td>{order.phone}</td>

                      <td>
                        <span className="flavour-pill">
                          {order.flavour}
                        </span>
                      </td>

                      <td>{order.quantity}</td>

                      <td>{orderDates[order.id] || "—"}</td>

                      <td>
                        <span className={`status-badge ${order.status}`}>
                          {order.status}
                        </span>
                      </td>

                      <td>
                        <select
                          className="status-select"
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(e) =>
                            updateStatus(
                              order.id,
                              e.target.value as Order["status"]
                            )
                          }
                        >
                          <option value="new">New</option>
                          <option value="packed">Packed</option>
                          <option value="shipped">Shipped</option>
                        </select>

                        {updatingId === order.id && (
                          <small className="updating">Saving...</small>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="footer">
          <span>© 2026 FIZZORA. ALL RIGHTS RESERVED.</span>
          <span>MADE TO POP. BUILT TO REFRESH.</span>
        </footer>
      </section>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .dashboard {
          min-height: 100vh;
          background: #f7f7f9;
          color: #24232b;
          font-family: Arial, Helvetica, sans-serif;
        }

        .sidebar {
          width: 245px;
          position: fixed;
          inset: 0 auto 0 0;
          background: #191820;
          color: white;
          padding: 30px 20px;
          display: flex;
          flex-direction: column;
          z-index: 10;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 65px;
        }

        .brand-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          background: linear-gradient(135deg, #ff9b45, #f04e75);
          font-size: 24px;
          font-weight: 900;
        }

        .brand h2 {
          margin: 0;
          font-size: 19px;
          letter-spacing: 2px;
        }

        .brand small,
        .profile small {
          display: block;
          color: #9997a4;
          font-size: 10px;
          margin-top: 5px;
          letter-spacing: 1.5px;
        }

        .side-label {
          color: #777581;
          font-size: 10px;
          letter-spacing: 2px;
          margin: 0 0 17px 10px;
        }

        .nav-item {
          border: 0;
          background: transparent;
          color: #aaa8b5;
          text-align: left;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 8px;
          cursor: pointer;
          font-size: 14px;
        }

        .nav-item span {
          margin-right: 12px;
        }

        .nav-item.active {
          color: white;
          background: linear-gradient(90deg, #f47750, #e84f77);
        }

        .sidebar-bottom {
          margin-top: auto;
        }

        .profile {
          border-top: 1px solid #373540;
          padding-top: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
        }

        .avatar {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #ff8558;
          font-weight: bold;
        }

        .logout {
          width: 100%;
          margin-top: 20px;
          padding: 12px;
          color: #ff9b86;
          background: #292631;
          border: 0;
          border-radius: 9px;
          cursor: pointer;
        }

        .main-content {
          margin-left: 245px;
          padding: 35px 42px;
          max-width: 1800px;
        }

        .topbar,
        .stat-top,
        .section-heading,
        .status-row,
        .orders-heading,
        .footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .topbar {
          margin-bottom: 30px;
        }

        .eyebrow {
          font-size: 10px;
          letter-spacing: 2px;
          color: #a09eaa;
          font-weight: bold;
        }

        h1 {
          margin: 8px 0 0;
          font-size: 31px;
          letter-spacing: -1px;
        }

        .refresh {
          padding: 12px 17px;
          background: white;
          border: 1px solid #e9e7ec;
          border-radius: 9px;
          cursor: pointer;
          color: #45434e;
        }

        .welcome {
          min-height: 185px;
          border-radius: 17px;
          padding: 32px 38px;
          background: linear-gradient(110deg, #24202d, #483044 65%, #8c4355);
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          overflow: hidden;
          position: relative;
        }

        .welcome-tag {
          font-size: 10px;
          letter-spacing: 2px;
          color: #ffc5a7;
        }

        .welcome h2 {
          font-size: clamp(25px, 3vw, 37px);
          margin: 15px 0 9px;
          letter-spacing: -1.5px;
        }

        .welcome h2 span {
          color: #ff9d69;
        }

        .welcome p {
          color: #d3cbd4;
          font-size: 13px;
        }

        .welcome-art {
          width: 125px;
          height: 125px;
          border: 1px solid #ffffff35;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transform: rotate(-12deg);
          background: #ffffff10;
        }

        .welcome-art span {
          font-size: 68px;
          font-weight: 900;
          color: #ff9d69;
        }

        .welcome-art small {
          font-size: 7px;
          letter-spacing: 1px;
        }

        .error-message {
          margin-top: 20px;
          padding: 14px 17px;
          background: #fff0ef;
          color: #b42318;
          border: 1px solid #ffd0cc;
          border-radius: 9px;
          font-size: 13px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
          margin: 25px 0;
        }

        .stat-card,
        .overview-card {
          background: white;
          border: 1px solid #eeedf1;
          border-radius: 13px;
          padding: 21px;
        }

        .stat-top {
          color: #777582;
          font-size: 12px;
        }

        .stat-icon {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-size: 17px;
        }

        .orange { background: #fff0e6; color: #f18442; }
        .pink { background: #ffeaf0; color: #e85e83; }
        .purple { background: #f0eaff; color: #8b69cf; }
        .green { background: #eaf6e8; color: #5a9a56; }

        .stat-card h2 {
          font-size: 29px;
          margin: 17px 0 5px;
          letter-spacing: -1px;
        }

        .stat-card p {
          color: #a09eaa;
          font-size: 11px;
          margin: 0;
        }

        .stat-card .best-flavour {
          font-size: 17px;
          margin-top: 23px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .overview-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 18px;
          margin-bottom: 28px;
        }

        .overview-card h3,
        .orders-heading h3 {
          font-size: 19px;
          margin: 8px 0;
        }

        .live-dot {
          color: #4d9b69;
          background: #e9f7ee;
          padding: 6px 9px;
          border-radius: 20px;
          font-size: 9px;
          letter-spacing: 1px;
        }

        .status-list {
          margin-top: 25px;
        }

        .status-row {
          margin: 17px 0 9px;
          font-size: 12px;
        }

        .status-name {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #777582;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .new-dot { background: #f29a52; }
        .packed-dot { background: #8b72d8; }
        .shipped-dot { background: #5aaf83; }

        .progress-track {
          height: 6px;
          background: #f0eff2;
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          border-radius: 10px;
        }

        .new-fill { background: #f29a52; }
        .packed-fill { background: #8b72d8; }
        .shipped-fill { background: #5aaf83; }

        .flavour-card h3 {
          margin-bottom: 23px;
        }

        .flavour-row {
          display: flex;
          align-items: center;
          padding: 15px 0;
          border-bottom: 1px solid #f0eff2;
          gap: 13px;
          font-size: 12px;
        }

        .flavour-row:last-child {
          border: 0;
        }

        .rank {
          color: #f18461;
          font-weight: bold;
        }

        .flavour-name {
          flex: 1;
          color: #65636e;
        }

        .orders-section {
          background: white;
          border: 1px solid #eeedf1;
          border-radius: 13px;
          padding: 25px;
        }

        .orders-heading {
          margin-bottom: 22px;
          align-items: flex-end;
        }

        .orders-heading p {
          color: #a09eaa;
          font-size: 12px;
          margin: 5px 0 0;
        }

        .order-count {
          background: #fff0e9;
          color: #e8754e;
          padding: 8px 12px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: bold;
        }

        .table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        table {
          width: 100%;
          min-width: 850px;
          border-collapse: collapse;
          text-align: left;
        }

        th {
          color: #a09eaa;
          font-size: 9px;
          letter-spacing: 1px;
          font-weight: bold;
          padding: 15px 12px;
          border-bottom: 1px solid #eeedf1;
        }

        td {
          padding: 16px 12px;
          border-bottom: 1px solid #f2f1f3;
          color: #777582;
          font-size: 11px;
        }

        .order-id {
          color: #e8754e;
          font-weight: bold;
        }

        .customer-name {
          color: #292832;
          font-weight: bold;
        }

        .flavour-pill {
          background: #fff1e9;
          color: #d8794c;
          padding: 6px 9px;
          border-radius: 20px;
          white-space: nowrap;
        }

        .status-badge {
          padding: 6px 9px;
          border-radius: 20px;
          font-size: 10px;
          text-transform: capitalize;
        }

        .status-badge.new {
          color: #b66d2f;
          background: #fff2df;
        }

        .status-badge.packed {
          color: #7054b4;
          background: #f0eaff;
        }

        .status-badge.shipped {
          color: #38865e;
          background: #e7f6ec;
        }

        .status-select {
          max-width: 105px;
          padding: 7px;
          border: 1px solid #e8e6eb;
          border-radius: 7px;
          background: white;
          font-size: 10px;
          cursor: pointer;
        }

        .status-select:disabled {
          opacity: 0.5;
          cursor: wait;
        }

        .updating {
          display: block;
          margin-top: 4px;
          color: #e8754e;
          font-size: 9px;
        }

        .empty-state {
          text-align: center;
          padding: 45px 15px;
        }

        .empty-state strong {
          display: block;
          color: #33313c;
          margin-top: 10px;
        }

        .empty-state p {
          color: #a09eaa;
          font-size: 11px;
        }

        .empty-icon {
          color: #f18461;
          font-size: 26px;
        }

        .footer {
          padding: 25px 0 5px;
          color: #aaa8b2;
          font-size: 9px;
          letter-spacing: 1px;
          gap: 10px;
        }

        @media (max-width: 1100px) {
          .main-content {
            padding: 25px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 760px) {
          .sidebar {
            position: relative;
            width: 100%;
            height: auto;
            padding: 17px 20px;
          }

          .brand {
            margin-bottom: 15px;
          }

          .side-label,
          .sidebar-bottom {
            display: none;
          }

          .nav-item {
            display: inline-block;
            padding: 10px 13px;
            margin-right: 5px;
          }

          .main-content {
            margin-left: 0;
            padding: 22px 15px;
          }

          .topbar {
            align-items: flex-start;
            gap: 12px;
          }

          h1 {
            font-size: 25px;
          }

          .refresh {
            font-size: 11px;
            padding: 10px;
          }

          .welcome {
            padding: 25px 20px;
          }

          .welcome-art {
            width: 75px;
            height: 75px;
            flex-shrink: 0;
          }

          .welcome-art span {
            font-size: 40px;
          }

          .welcome-art small {
            font-size: 5px;
          }

          .stats-grid {
            gap: 10px;
          }

          .stat-card {
            padding: 15px;
          }

          .stat-card h2 {
            font-size: 24px;
          }

          .overview-grid {
            grid-template-columns: 1fr;
          }

          .orders-section {
            padding: 16px;
          }

          .footer {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </main>
  );
}
