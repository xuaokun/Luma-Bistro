"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChefHat,
  Clock3,
  MapPin,
  Menu as MenuIcon,
  Phone,
  Users,
  UtensilsCrossed,
  Wine
} from "lucide-react";

const heroImage =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=700&q=85",
    alt: "Candlelit bistro table set for dinner"
  },
  {
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=85",
    alt: "Warm restaurant dining room with tables"
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=700&q=85",
    alt: "Wine glass in a golden restaurant setting"
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=85",
    alt: "Seasonal plated dinner"
  }
];

const menuItems = [
  {
    name: "Burrata & Heirloom Tomato Salad",
    category: "Starters",
    price: 16,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=85",
    description: "Basil oil, toasted seeds, cracked pepper"
  },
  {
    name: "Charred Focaccia & Garden Herbs",
    category: "Starters",
    price: 12,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=85",
    description: "Whipped ricotta, rosemary, olive oil"
  },
  {
    name: "Seared Salmon with Lemon & Herbs",
    category: "Mains",
    price: 28,
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=85",
    description: "Broccolini, capers, brown butter"
  },
  {
    name: "Slow Roasted Short Rib",
    category: "Mains",
    price: 34,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=85",
    description: "Parsnip puree, red wine jus"
  },
  {
    name: "Handmade Pappardelle with Wild Mushrooms",
    category: "Pasta",
    price: 24,
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=85",
    description: "Truffle cream, aged parmesan"
  },
  {
    name: "Crisp Potato Gratin",
    category: "Sides",
    price: 10,
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=85",
    description: "Gruyere, thyme, sea salt"
  },
  {
    name: "Torta Caprese with Espresso Cream",
    category: "Desserts",
    price: 12,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=85",
    description: "Dark chocolate, almond crumb"
  }
];

const categories = ["All", "Starters", "Mains", "Pasta", "Sides", "Desserts"];

const hours = [
  ["Mon", "Closed"],
  ["Tue - Thu", "5:00 PM - 10:00 PM"],
  ["Fri - Sat", "5:00 PM - 11:00 PM"],
  ["Sun", "4:00 PM - 9:00 PM"]
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [reservationSent, setReservationSent] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [shotMode, setShotMode] = useState<string | null>(null);

  useEffect(() => {
    setShotMode(new URLSearchParams(window.location.search).get("shot"));
  }, []);

  const filteredMenu = useMemo(() => {
    if (activeCategory === "All") {
      return menuItems;
    }

    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  function handleReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReservationSent(true);
  }

  if (shotMode === "cta") {
    return (
      <main className="shot-page">
        <section className="portfolio-cta shot-cta">
          <div>
            <p className="overline">Fiverr ready demo</p>
            <h1>Luma Bistro</h1>
            <h2>Restaurant websites that turn visitors into bookings.</h2>
          </div>
          <a className="button button-primary" href="#reservations">
            Book a Table
          </a>
        </section>
      </main>
    );
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Luma Bistro home">
          <span>LUMA</span>
          <small>BISTRO</small>
        </a>

        <nav className={mobileNavOpen ? "top-nav top-nav-open" : "top-nav"}>
          <a href="#menu" onClick={() => setMobileNavOpen(false)}>
            Menu
          </a>
          <a href="#reservations" onClick={() => setMobileNavOpen(false)}>
            Reservations
          </a>
          <a href="#visit" onClick={() => setMobileNavOpen(false)}>
            Visit Us
          </a>
        </nav>

        <a className="header-cta" href="#reservations">
          Reserve a Table
        </a>
        <button
          className="icon-button"
          type="button"
          aria-label="Open navigation"
          onClick={() => setMobileNavOpen((value) => !value)}
        >
          <MenuIcon size={26} strokeWidth={2} />
        </button>
      </header>

      <section id="top" className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="overline">Seasonal kitchen & wine bar</p>
          <h1>Luma Bistro</h1>
          <p className="hero-copy">A candlelit neighborhood dining room built around seasonal plates, graceful service, and a wine list with a little sparkle.</p>
          <div className="rule">
            <span />
            <Wine size={20} />
            <span />
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#reservations">
              Reserve a Table
            </a>
            <a className="button button-secondary" href="#menu">
              View Menu
            </a>
          </div>
        </div>
      </section>

      <section id="menu" className="menu-section section-light">
        <div className="section-title">
          <span />
          <div>
            <p>Menu</p>
            <ChefHat size={18} />
          </div>
          <span />
        </div>

        <div className="filter-bar" aria-label="Menu categories">
          {categories.map((category) => (
            <button
              key={category}
              className={category === activeCategory ? "filter-active" : ""}
              type="button"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-grid" aria-live="polite">
          {filteredMenu.map((item) => (
            <article className="menu-card" key={item.name}>
              <img src={item.image} alt={item.name} />
              <div className="menu-card-body">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <strong>${item.price}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-band">
        <div id="reservations" className="reservations panel">
          <div className="panel-heading">
            <CalendarDays size={22} />
            <h2>Reservations</h2>
          </div>
          <form onSubmit={handleReservation}>
            <label htmlFor="reservation-date">
              <span>Date</span>
              <input id="reservation-date" required type="date" />
            </label>
            <label htmlFor="reservation-time">
              <span>Time</span>
              <input id="reservation-time" required type="time" />
            </label>
            <label htmlFor="reservation-guests">
              <span>Guests</span>
              <select id="reservation-guests" required defaultValue="">
                <option value="" disabled>
                  Select guests
                </option>
                <option>2 guests</option>
                <option>4 guests</option>
                <option>6 guests</option>
                <option>8 guests</option>
              </select>
            </label>
            <label htmlFor="reservation-name">
              <span>Name</span>
              <input id="reservation-name" required type="text" placeholder="Avery Stone" />
            </label>
            <label htmlFor="reservation-email">
              <span>Email</span>
              <input id="reservation-email" required type="email" placeholder="avery@example.com" />
            </label>
            <label htmlFor="reservation-phone">
              <span>Phone</span>
              <input id="reservation-phone" required type="tel" placeholder="(555) 012-4499" />
            </label>
            <button className="button button-primary form-button" type="submit">
              Reserve a Table
            </button>
            {reservationSent ? (
              <p className="form-success" role="status">
                Request received. We will confirm your table shortly.
              </p>
            ) : null}
          </form>
        </div>

        <div id="gallery" className="gallery panel">
          <div className="panel-heading">
            <Wine size={22} />
            <h2>Gallery</h2>
          </div>
          <div className="gallery-main">
            <img
              src={galleryImages[galleryIndex].src}
              alt={galleryImages[galleryIndex].alt}
            />
          </div>
          <div className="gallery-strip">
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className={galleryIndex === index ? "gallery-dot active-dot" : "gallery-dot"}
                aria-label={`Show gallery image ${index + 1}`}
                onClick={() => setGalleryIndex(index)}
              />
            ))}
          </div>
        </div>

        <div id="visit" className="visit panel">
          <div className="panel-heading">
            <MapPin size={22} />
            <h2>Visit Us</h2>
          </div>
          <div className="visit-grid">
            <Clock3 className="visit-icon" size={28} />
            <dl className="hours-list">
              {hours.map(([day, time]) => (
                <div key={day}>
                  <dt>{day}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
            <MapPin className="visit-icon" size={28} />
            <address>
              123 Oak Street
              <br />
              Portland, OR 97201
            </address>
            <Phone className="visit-icon" size={28} />
            <p>(503) 555-0198</p>
          </div>
          <div className="map-card" aria-label="Map preview for Luma Bistro">
            <div className="map-grid-line one" />
            <div className="map-grid-line two" />
            <div className="map-grid-line three" />
            <MapPin size={34} />
          </div>
        </div>
      </section>

      <section id="portfolio-cta" className="portfolio-cta">
        <div>
          <p className="overline">Fiverr ready demo</p>
          <h2>Restaurant websites that turn visitors into bookings.</h2>
        </div>
        <a className="button button-primary" href="#reservations">
          Book a Table
        </a>
      </section>

      <nav className="mobile-tabbar" aria-label="Mobile quick navigation">
        <a href="#reservations">
          <CalendarDays size={24} />
          <span>Reservations</span>
        </a>
        <a href="#menu">
          <UtensilsCrossed size={24} />
          <span>Menu</span>
        </a>
        <a href="#visit">
          <MapPin size={24} />
          <span>Visit Us</span>
        </a>
      </nav>
    </main>
  );
}
