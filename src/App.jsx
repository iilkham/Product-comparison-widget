import { useState, useEffect, useMemo } from "react";
import { Plus, X, Zap, Trophy } from "lucide-react";


const CATALOG = [
  {
    id: "galaxy-s25",
    name: "Galaxy S25",
    brand: "Samsung",
    price: 899,
    screen: 6.2,
    battery: 4000,
    ram: 12,
    storage: 256,
    camera: 50,
    weight: 168,
    rating: 4.6,
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    brand: "Apple",
    price: 999,
    screen: 6.1,
    battery: 3561,
    ram: 8,
    storage: 256,
    camera: 48,
    weight: 170,
    rating: 4.8,
  },
  {
    id: "xiaomi-15",
    name: "Xiaomi 15",
    brand: "Xiaomi",
    price: 649,
    screen: 6.36,
    battery: 5400,
    ram: 12,
    storage: 256,
    camera: 50,
    weight: 191,
    rating: 4.5,
  },
  {
    id: "pixel-9",
    name: "Pixel 9",
    brand: "Google",
    price: 799,
    screen: 6.3,
    battery: 4700,
    ram: 12,
    storage: 128,
    camera: 50,
    weight: 198,
    rating: 4.4,
  },
  {
    id: "oneplus-13",
    name: "OnePlus 13",
    brand: "OnePlus",
    price: 729,
    screen: 6.82,
    battery: 6000,
    ram: 16,
    storage: 256,
    camera: 50,
    weight: 210,
    rating: 4.7,
  },
  {
    id: "honor-magic7",
    name: "Magic7",
    brand: "Honor",
    price: 599,
    screen: 6.43,
    battery: 5850,
    ram: 12,
    storage: 256,
    camera: 50,
    weight: 213,
    rating: 4.3,
  },
];

const MAX_SLOTS = 4;
const STORAGE_KEY = "product-comparison-selection";


const ROWS = [
  {
    key: "price",
    label: "Цена",
    format: (v) => `$${v}`,
    best: "min",
  },
  {
    key: "screen",
    label: "Экран",
    format: (v) => `${v}″`,
    best: "max",
  },
  {
    key: "battery",
    label: "Батарея",
    format: (v) => `${v.toLocaleString("ru-RU")} мА·ч`,
    best: "max",
  },
  {
    key: "ram",
    label: "Оперативная память",
    format: (v) => `${v} ГБ`,
    best: "max",
  },
  {
    key: "storage",
    label: "Встроенная память",
    format: (v) => `${v} ГБ`,
    best: "max",
  },
  {
    key: "camera",
    label: "Основная камера",
    format: (v) => `${v} Мп`,
    best: "max",
  },
  {
    key: "weight",
    label: "Вес",
    format: (v) => `${v} г`,
    best: "min",
  },
  {
    key: "rating",
    label: "Рейтинг",
    format: (v) => `${v.toFixed(1)} / 5`,
    best: "max",
  },
];

function getValue(product, key) {
  return product[key];
}

function computeWinners(products, row) {
  if (!row.best || products.length < 2) return new Set();
  const vals = products.map((p) => getValue(p, row.key));
  const target = row.best === "max" ? Math.max(...vals) : Math.min(...vals);
  const winners = products
    .filter((p) => getValue(p, row.key) === target)
    .map((p) => p.id);
  return winners.length === products.length ? new Set() : new Set(winners);
}

export default function ProductComparisonWidget() {
  const [selected, setSelected] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage
        ? localStorage.getItem(STORAGE_KEY)
        : null;
      if (raw) {
        const ids = JSON.parse(raw);
        if (Array.isArray(ids)) setSelected(ids.filter(Boolean));
      }
    } catch (e) {
      
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
    } catch (e) {
      
    }
  }, [selected, loaded]);

  const products = useMemo(
    () => selected.map((id) => CATALOG.find((p) => p.id === id)).filter(Boolean),
    [selected]
  );

  function addProduct(id) {
    setSelected((prev) => {
      if (prev.includes(id) || prev.length >= MAX_SLOTS) return prev;
      return [...prev, id];
    });
  }

  function removeProduct(id) {
    setSelected((prev) => prev.filter((p) => p !== id));
  }

  function clearAll() {
    setSelected([]);
  }

  const available = CATALOG.filter((p) => !selected.includes(p.id));

  return (
    <div style={styles.page}>
      <style>{fontImport}</style>
      <div style={styles.wrap}>
        <header style={styles.header}>
          <div style={styles.eyebrow}>СПЕЦИФИКАЦИЯ · СМАРТФОНЫ</div>
          <h1 style={styles.title}>Сравнение товаров</h1>
          <p style={styles.subtitle}>
            Добавьте до {MAX_SLOTS} моделей, чтобы сравнить их характеристики
            side by side. Панель отмечает лидера в каждой строке, где он есть.
          </p>
        </header>

        {}
        <section style={styles.catalogSection}>
          <div style={styles.sectionLabel}>
            <span>КАТАЛОГ</span>
            <span style={styles.sectionLabelMuted}>
              Выбрано {selected.length}/{MAX_SLOTS}
            </span>
          </div>
          <div style={styles.catalogGrid}>
            {CATALOG.map((p) => {
              const isSelected = selected.includes(p.id);
              const isFull = selected.length >= MAX_SLOTS && !isSelected;
              return (
                <button
                  key={p.id}
                  onClick={() => (isSelected ? removeProduct(p.id) : addProduct(p.id))}
                  disabled={isFull}
                  style={{
                    ...styles.catalogCard,
                    ...(isSelected ? styles.catalogCardActive : {}),
                    ...(isFull ? styles.catalogCardDisabled : {}),
                  }}
                >
                  <div style={styles.catalogCardTop}>
                    <span style={styles.catalogBrand}>{p.brand}</span>
                    {isSelected ? (
                      <X size={14} color="#FFB000" />
                    ) : (
                      <Plus size={14} color={isFull ? "#4A5062" : "#8B93A7"} />
                    )}
                  </div>
                  <div style={styles.catalogName}>{p.name}</div>
                  <div style={styles.catalogPrice}>${p.price}</div>
                </button>
              );
            })}
          </div>
        </section>

        {}
        <section style={styles.compareSection}>
          <div style={styles.sectionLabel}>
            <span>СРАВНЕНИЕ</span>
            {products.length > 0 && (
              <button onClick={clearAll} style={styles.clearBtn}>
                Очистить всё
              </button>
            )}
          </div>

          {products.length === 0 ? (
            <div style={styles.emptyState}>
              <Zap size={20} color="#4A5062" />
              <div style={styles.emptyTitle}>Пока ничего не выбрано</div>
              <div style={styles.emptyBody}>
                Выберите модель в каталоге выше, чтобы начать сравнение.
              </div>
            </div>
          ) : (
            <div style={styles.tableScroll}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.thCorner}></th>
                    {products.map((p) => (
                      <th key={p.id} style={styles.th}>
                        <div style={styles.thName}>{p.name}</div>
                        <div style={styles.thBrand}>{p.brand}</div>
                        <button
                          onClick={() => removeProduct(p.id)}
                          style={styles.removeBtn}
                          aria-label={`Убрать ${p.name}`}
                        >
                          <X size={12} />
                          Убрать
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row, i) => {
                    const winners = computeWinners(products, row);
                    return (
                      <tr
                        key={row.key}
                        style={i % 2 === 0 ? styles.trEven : styles.trOdd}
                      >
                        <td style={styles.rowLabel}>{row.label}</td>
                        {products.map((p) => {
                          const isWinner = winners.has(p.id);
                          const raw = getValue(p, row.key);
                          return (
                            <td
                              key={p.id}
                              style={{
                                ...styles.td,
                                ...(isWinner ? styles.tdWinner : {}),
                              }}
                            >
                              <span style={styles.tdValue}>
                                {row.format(raw, p)}
                              </span>
                              {isWinner && (
                                <Trophy
                                  size={12}
                                  color="#FFB000"
                                  style={{ marginLeft: 6, flexShrink: 0 }}
                                />
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {available.length > 0 && products.length > 0 && products.length < MAX_SLOTS && (
            <div style={styles.addMoreRow}>
              <span style={styles.addMoreLabel}>Добавить ещё:</span>
              {available.slice(0, 5).map((p) => (
                <button
                  key={p.id}
                  onClick={() => addProduct(p.id)}
                  style={styles.addMoreChip}
                >
                  + {p.name}
                </button>
              ))}
            </div>
          )}
        </section>

        <footer style={styles.footer}>
          Выбор сохраняется автоматически в этом браузере.
        </footer>
      </div>
    </div>
  );
}

const fontImport = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
`;

const colors = {
  bg: "#12151C",
  panel: "#181C26",
  panelAlt: "#1D2230",
  border: "#272E3D",
  amber: "#FFB000",
  amberDim: "rgba(255,176,0,0.12)",
  text: "#E7E9EF",
  textMuted: "#8B93A7",
  textFaint: "#4A5062",
};

const styles = {
  page: {
    minHeight: "100%",
    background: colors.bg,
    color: colors.text,
    fontFamily: "'Space Grotesk', sans-serif",
    padding: "32px 20px 48px",
  },
  wrap: {
    maxWidth: 960,
    margin: "0 auto",
  },
  header: {
    marginBottom: 28,
    borderBottom: `1px solid ${colors.border}`,
    paddingBottom: 20,
  },
  eyebrow: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    letterSpacing: "0.14em",
    color: colors.amber,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    margin: 0,
    letterSpacing: "-0.01em",
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: 8,
    maxWidth: 540,
    lineHeight: 1.5,
  },
  sectionLabel: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    letterSpacing: "0.1em",
    color: colors.textMuted,
    marginBottom: 12,
  },
  sectionLabelMuted: {
    color: colors.textFaint,
  },
  catalogSection: {
    marginBottom: 32,
  },
  catalogGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
    gap: 10,
  },
  catalogCard: {
    background: colors.panel,
    border: `1px solid ${colors.border}`,
    borderRadius: 10,
    padding: "12px 12px 10px",
    textAlign: "left",
    cursor: "pointer",
    color: colors.text,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    transition: "border-color 0.15s ease, background 0.15s ease",
  },
  catalogCardActive: {
    borderColor: colors.amber,
    background: colors.amberDim,
  },
  catalogCardDisabled: {
    opacity: 0.4,
    cursor: "not-allowed",
  },
  catalogCardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  catalogBrand: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    letterSpacing: "0.06em",
    color: colors.textMuted,
    textTransform: "uppercase",
  },
  catalogName: {
    fontSize: 14,
    fontWeight: 600,
  },
  catalogPrice: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    color: colors.textMuted,
  },
  compareSection: {
    marginBottom: 8,
  },
  clearBtn: {
    background: "none",
    border: "none",
    color: colors.textMuted,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    letterSpacing: "0.06em",
    cursor: "pointer",
    textDecoration: "underline",
    padding: 0,
  },
  emptyState: {
    border: `1px dashed ${colors.border}`,
    borderRadius: 12,
    padding: "36px 20px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
  },
  emptyTitle: {
    fontWeight: 600,
    fontSize: 14,
    marginTop: 4,
  },
  emptyBody: {
    color: colors.textMuted,
    fontSize: 13,
    maxWidth: 300,
  },
  tableScroll: {
    overflowX: "auto",
    border: `1px solid ${colors.border}`,
    borderRadius: 12,
  },
  table: {
    borderCollapse: "collapse",
    width: "100%",
    minWidth: 480,
  },
  thCorner: {
    background: colors.panelAlt,
    borderBottom: `1px solid ${colors.border}`,
    width: 170,
  },
  th: {
    background: colors.panelAlt,
    borderBottom: `1px solid ${colors.border}`,
    borderLeft: `1px solid ${colors.border}`,
    padding: "14px 16px",
    textAlign: "left",
    verticalAlign: "top",
  },
  thName: {
    fontSize: 14,
    fontWeight: 700,
  },
  thBrand: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: colors.textMuted,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    marginTop: 2,
  },
  removeBtn: {
    marginTop: 8,
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    background: "none",
    border: `1px solid ${colors.border}`,
    borderRadius: 6,
    color: colors.textMuted,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    letterSpacing: "0.04em",
    padding: "4px 8px",
    cursor: "pointer",
  },
  trEven: {
    background: colors.panel,
  },
  trOdd: {
    background: colors.bg,
  },
  rowLabel: {
    padding: "12px 16px",
    fontSize: 13,
    color: colors.textMuted,
    fontFamily: "'JetBrains Mono', monospace",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "12px 16px",
    borderLeft: `1px solid ${colors.border}`,
    fontSize: 13,
    display: "table-cell",
  },
  tdWinner: {
    background: colors.amberDim,
  },
  tdValue: {
    display: "inline-flex",
    alignItems: "center",
  },
  addMoreRow: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },
  addMoreLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: colors.textFaint,
  },
  addMoreChip: {
    background: "none",
    border: `1px solid ${colors.border}`,
    borderRadius: 999,
    color: colors.textMuted,
    fontSize: 12,
    padding: "5px 12px",
    cursor: "pointer",
  },
  footer: {
    marginTop: 28,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: colors.textFaint,
    textAlign: "center",
  },
};
