import React, { useState } from "react";

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState("Electronics");

  const [cart, setCart] = useState([]);

  const [currentPage, setCurrentPage] =
    useState("home");

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹2499",
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹3999",
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "₹2199",
      category: "Fashion",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    },
    {
      id: 4,
      name: "Sandwich Maker",
      price: "₹1995",
      category: "Appliances",
      image:
        "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSx0DTp3GXU9QFkN3kmyvZCpJ0KPK54FvUd_6_gfzOPuXp1mYgyqrG4seKR1HubRa_PE7nIefV9BIlWRq0YJLQR9y_UkiXF4X6UQ0He0F5iYDH6Xn_8lSwxyw",
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      price: "₹1799",
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400",
    },
    {
      id: 6,
      name: "Microwave",
      price: "₹9699",
      category: "Appliances",
      image:
        "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTCYom1a47MzOlCsZfRBSsQ3Hvwvqcn_cQPCe4gylohevpZLz_KUIagiAixLzN1drWHSnR0mxW1p2UjT0ISeO-NivRIK_Ljx5o9aiwfJT0Y2L3DrnKThknjUhc",
    },
    {
      id: 7,
      name: "Women's Shirt",
      price: "₹1000",
      category: "Fashion",
      image:
        "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTUgje_qyIABZYWXSYkkVcJ4JDD-1kCcYLp9QWhehZ0zQPxuAazLtbWp4p9ByllIBMf3vloPRkkP18PanpQx-TGRBDca5EsfbEu_7j8THs",
    },
    {
      id: 8,
      name: "Men's Shirt",
      price: "₹1000",
      category: "Fashion",
      image:
        "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTATemGb-QcrXtDmx3RU7BU9nx8ALjUYuln7bbL_LwhUbcHvHNI62gSUDCUAHrH88BAwu36ZQoeSq55tcTMJJ6ErjUBEiVxl3MPq876cNeQAugKgCtHHZibfg",
    },
    {
      id: 9,
      name: "Vegetable Chopper",
      price: "₹649",
      category: "Appliances",
      image:
        "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSFXlHeoe93Kgb_H4saqyRzjsE4RSlUuBfCh6ZTpcE1vm5eUE5JhADh0o_Dr1EyHR6tXPaMC6SQ_VkY-gknk-1tZCT_P1UlD_5Z05VwC2_XjbmtjK58NeLRNQ",
    },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory
        );

  const addToCart = (product) => {
    const exists = cart.find(
      (item) => item.id === product.id
    );

    if (!exists) {
      setCart([...cart, product]);
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f7fb",
      }}
    >
      {/* Navbar */}
      <header
        style={{
          backgroundColor: "#1e293b",
          color: "white",
          padding: "15px 5%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <h1 style={{ margin: 0 }}>ShopEasy</h1>

        <nav
          style={{
            display: "flex",
            gap: "25px",
            alignItems: "center",
          }}
        >
          <a
            href="#home"
            style={navStyle}
            onClick={() =>
              setCurrentPage("home")
            }
          >
            Home
          </a>

          <a
            href="#products"
            style={navStyle}
            onClick={() =>
              setCurrentPage("home")
            }
          >
            Products
          </a>

          <a
            href="#contact"
            style={navStyle}
            onClick={() =>
              setCurrentPage("home")
            }
          >
            Contact
          </a>

          <div
            onClick={() =>
              setCurrentPage("cart")
            }
            style={{
              cursor: "pointer",
              position: "relative",
              fontSize: "24px",
            }}
          >
            🛒

            <span
              style={{
                position: "absolute",
                top: "-10px",
                right: "-12px",
                backgroundColor: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 7px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {cart.length}
            </span>
          </div>
        </nav>
      </header>

      {/* HOME PAGE */}
      {currentPage === "home" && (
        <>
          {/* Hero Section */}
          <section
            id="home"
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              flexDirection: "column",
              background:
                "linear-gradient(to right, #4facfe, #00c6ff)",
              color: "white",
              padding: "20px",
            }}
          >
            <h2
              style={{
                fontSize: "50px",
                marginBottom: "20px",
              }}
            >
              Welcome to ShopEasy
            </h2>

            <p
              style={{
                fontSize: "20px",
                maxWidth: "650px",
                lineHeight: "1.6",
              }}
            >
              Your one-stop destination for
              electronics, fashion, and appliances.
              Explore premium products with modern
              design and affordable prices.
            </p>

            <a href="#products">
              <button
                style={heroButton}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor =
                    "#dbeafe";
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor =
                    "white";
                }}
              >
                Explore Products
              </button>
            </a>
          </section>

          {/* Products */}
          <section
            id="products"
            style={{ padding: "60px 5%" }}
          >
            <h2 style={sectionTitle}>
              Our Products
            </h2>

            {/* Categories */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "15px",
                marginBottom: "40px",
                flexWrap: "wrap",
              }}
            >
              {[
                "All",
                "Electronics",
                "Fashion",
                "Appliances",
              ].map((category) => (
                <button
                  key={category}
                  onClick={() =>
                    setSelectedCategory(category)
                  }
                  style={{
                    ...categoryButton,
                    backgroundColor:
                      selectedCategory === category
                        ? "#2563eb"
                        : "white",
                    color:
                      selectedCategory === category
                        ? "white"
                        : "#111",
                  }}
                  onMouseOver={(e) => {
                    if (
                      selectedCategory !== category
                    ) {
                      e.target.style.backgroundColor =
                        "#dbeafe";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (
                      selectedCategory !== category
                    ) {
                      e.target.style.backgroundColor =
                        "white";
                    }
                  }}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Product Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(3, 1fr)",
                gap: "30px",
              }}
            >
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  style={cardStyle}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  <div style={{ padding: "20px" }}>
                    <p style={categoryText}>
                      {product.category}
                    </p>

                    <h3>{product.name}</h3>

                    <h4 style={{ color: "green" }}>
                      {product.price}
                    </h4>

                    <button
                      style={{
                        ...cartButton,
                        backgroundColor:
                          cart.find(
                            (item) =>
                              item.id === product.id
                          )
                            ? "green"
                            : "#2563eb",
                      }}
                      onClick={() =>
                        addToCart(product)
                      }
                      onMouseOver={(e) => {
                        if (
                          !cart.find(
                            (item) =>
                              item.id === product.id
                          )
                        ) {
                          e.target.style.backgroundColor =
                            "#1d4ed8";
                        }
                      }}
                      onMouseOut={(e) => {
                        if (
                          !cart.find(
                            (item) =>
                              item.id === product.id
                          )
                        ) {
                          e.target.style.backgroundColor =
                            "#2563eb";
                        }
                      }}
                    >
                      {cart.find(
                        (item) =>
                          item.id === product.id
                      )
                        ? "Added to Cart ✓"
                        : "Add to Cart"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section
            id="contact"
            style={{
              backgroundColor: "#1e293b",
              color: "white",
              textAlign: "center",
              padding: "50px 20px",
            }}
          >
            <h2>Contact Us</h2>

            <p>Email: support@shopeasy.com</p>

            <p>Phone: +91 9876543210</p>

            <p>Address: New Delhi, India</p>
          </section>
        </>
      )}

      {/* CART PAGE */}
      {currentPage === "cart" && (
        <section
          style={{
            minHeight: "100vh",
            padding: "120px 5%",
            backgroundColor: "#f4f7fb",
          }}
        >
          <h1
            style={{
              fontSize: "42px",
              marginBottom: "40px",
            }}
          >
            Shopping Cart
          </h1>

          {cart.length === 0 ? (
            <h2>No items in cart</h2>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(3, 1fr)",
                gap: "30px",
              }}
            >
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={cardStyle}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "100%",
                      height: "250px",
                      objectFit: "cover",
                    }}
                  />

                  <div style={{ padding: "20px" }}>
                    <p style={categoryText}>
                      {item.category}
                    </p>

                    <h2>{item.name}</h2>

                    <h3 style={{ color: "green" }}>
                      {item.price}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#0f172a",
          color: "white",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <p>
          © 2026 ShopEasy | All Rights Reserved
        </p>
      </footer>
    </div>
  );
}

const navStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "16px",
};

const heroButton = {
  marginTop: "30px",
  padding: "14px 30px",
  border: "none",
  borderRadius: "30px",
  backgroundColor: "white",
  color: "#2563eb",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  transition: "0.3s",
};

const sectionTitle = {
  textAlign: "center",
  fontSize: "36px",
  marginBottom: "30px",
  color: "#111827",
};

const categoryButton = {
  padding: "10px 20px",
  borderRadius: "25px",
  border: "1px solid #2563eb",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "0.3s",
};

const cardStyle = {
  backgroundColor: "white",
  borderRadius: "15px",
  overflow: "hidden",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const categoryText = {
  color: "#2563eb",
  fontWeight: "bold",
  fontSize: "14px",
};

const cartButton = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#2563eb",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "0.3s",
  marginTop: "10px",
};