import http from "node:http";

const PORT = Number(process.env.PORT || 4173);

const PRODUCTS = [
  { id: "p1", name: "Mechanical Keyboard", price: 89.99 },
  { id: "p2", name: "USB-C Dock", price: 54.5 },
  { id: "p3", name: "4K Monitor Stand", price: 39.0 },
];

const HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>ShopDemo E-Commerce</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; color: #0f172a; }
    header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 1rem; }
    .card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 1rem; margin: 0.75rem 0; }
    .hidden { display: none; }
    .error { color: #dc2626; font-weight: 600; }
    button { background: #4f46e5; color: #fff; border: 0; padding: 0.5rem 0.9rem; border-radius: 6px; cursor: pointer; }
    button.secondary { background: #64748b; }
    input { padding: 0.45rem 0.6rem; border: 1px solid #cbd5e1; border-radius: 6px; margin: 0.25rem 0; display: block; width: 260px; }
  </style>
</head>
<body>
  <header>
    <h1>ShopDemo</h1>
    <div>
      <button id="nav-cart" class="secondary hidden" type="button">Cart (<span id="cart-count">0</span>)</button>
    </div>
  </header>

  <section id="login-view" class="card">
    <h2>Sign In</h2>
    <form id="login-form">
      <label>Username <input id="username" name="username" /></label>
      <label>Password <input id="password" name="password" type="password" /></label>
      <button id="login-btn" type="submit">Login</button>
    </form>
    <p id="login-error" class="error hidden" role="alert"></p>
  </section>

  <section id="inventory-view" class="hidden">
    <h2>Products</h2>
    <div id="product-list"></div>
  </section>

  <section id="cart-view" class="hidden card">
    <h2>Your Cart</h2>
    <ul id="cart-items"></ul>
    <p>Total: $<span id="cart-total">0.00</span></p>
    <button id="proceed-checkout" type="button">Proceed to Checkout</button>
    <button id="back-to-shop" class="secondary" type="button">Continue Shopping</button>
  </section>

  <section id="checkout-view" class="hidden card">
    <h2>Checkout</h2>
    <form id="checkout-form">
      <label>Full Name <input id="checkout-name" /></label>
      <label>Address <input id="checkout-address" /></label>
      <label>Postal Code <input id="checkout-zip" /></label>
      <button id="place-order" type="submit">Place Order</button>
    </form>
    <p id="checkout-error" class="error hidden" role="alert"></p>
    <p id="order-confirmation" class="hidden" role="status"></p>
  </section>

  <script>
    const state = { products: [], cart: [] };
    const show = (id) => document.getElementById(id).classList.remove("hidden");
    const hide = (id) => document.getElementById(id).classList.add("hidden");

    function updateCartUI() {
      document.getElementById("cart-count").textContent = String(state.cart.length);
      const list = document.getElementById("cart-items");
      list.innerHTML = "";
      let total = 0;
      state.cart.forEach((item, idx) => {
        total += item.price;
        const li = document.createElement("li");
        li.textContent = item.name + " - $" + item.price.toFixed(2) + " ";
        const rm = document.createElement("button");
        rm.type = "button";
        rm.textContent = "Remove";
        rm.dataset.testid = "remove-" + item.id;
        rm.onclick = () => { state.cart.splice(idx, 1); updateCartUI(); };
        li.appendChild(rm);
        list.appendChild(li);
      });
      document.getElementById("cart-total").textContent = total.toFixed(2);
    }

    document.getElementById("login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      hide("login-error");
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const err = await res.json();
        const el = document.getElementById("login-error");
        el.textContent = err.message;
        show("login-error");
        return;
      }
      const prodRes = await fetch("/api/products");
      const { products } = await prodRes.json();
      state.products = products;
      const container = document.getElementById("product-list");
      container.innerHTML = "";
      products.forEach((p) => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = "<strong>" + p.name + "</strong> — $" + p.price.toFixed(2) + " ";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "Add to Cart";
        btn.dataset.testid = "add-" + p.id;
        btn.onclick = () => { state.cart.push(p); updateCartUI(); };
        div.appendChild(btn);
        container.appendChild(div);
      });
      hide("login-view");
      show("inventory-view");
      show("nav-cart");
    });

    document.getElementById("nav-cart").onclick = () => {
      hide("inventory-view");
      hide("checkout-view");
      show("cart-view");
    };
    document.getElementById("back-to-shop").onclick = () => {
      hide("cart-view");
      show("inventory-view");
    };
    document.getElementById("proceed-checkout").onclick = () => {
      hide("cart-view");
      show("checkout-view");
    };
    document.getElementById("checkout-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      hide("checkout-error");
      const name = document.getElementById("checkout-name").value.trim();
      const address = document.getElementById("checkout-address").value.trim();
      const zip = document.getElementById("checkout-zip").value.trim();
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, address, zip, items: state.cart }),
      });
      const data = await res.json();
      if (!res.ok) {
        const err = document.getElementById("checkout-error");
        err.textContent = data.message;
        show("checkout-error");
        return;
      }
      const conf = document.getElementById("order-confirmation");
      conf.textContent = "Order confirmed: " + data.orderId;
      show("order-confirmation");
      state.cart = [];
      updateCartUI();
    });
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const url = req.url || "/";

  if (req.method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(HTML);
    return;
  }

  if (req.method === "GET" && url === "/api/products") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ products: PRODUCTS }));
    return;
  }

  if (req.method === "POST" && (url === "/api/login" || url === "/api/checkout")) {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      let parsed = {};
      try {
        parsed = JSON.parse(body || "{}");
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid JSON payload" }));
        return;
      }

      if (url === "/api/login") {
        if (parsed.username === "standard_user" && parsed.password === "secret_pass") {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ token: "demo-session-token", user: parsed.username }));
        } else {
          res.writeHead(401, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Invalid username or password" }));
        }
        return;
      }

      if (!parsed.name || !parsed.address || !parsed.zip || !Array.isArray(parsed.items) || parsed.items.length === 0) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Shipping details and at least one cart item are required." }));
        return;
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ orderId: "ORD-2026-8841", status: "CONFIRMED" }));
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`ShopDemo listening on http://127.0.0.1:${PORT}`);
});
