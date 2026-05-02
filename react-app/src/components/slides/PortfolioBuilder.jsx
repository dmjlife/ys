import { useEffect, useMemo, useRef, useState } from "react";
import Slide from "../Slide";
import { speakerNotes } from "../../data/speakerNotes";
import { useCalc2 } from "../../hooks/useCalc2";

const FALLBACK_ASSETS = [
  { name: "Bitcoin", symbol: "BTC", priceUsd: 68420.15 },
  { name: "Ethereum", symbol: "ETH", priceUsd: 3512.42 },
  { name: "Solana", symbol: "SOL", priceUsd: 178.87 },
  { name: "Cardano", symbol: "ADA", priceUsd: 0.82 },
  { name: "Chainlink", symbol: "LINK", priceUsd: 18.44 },
  { name: "Avalanche", symbol: "AVAX", priceUsd: 47.13 },
  { name: "Polygon", symbol: "MATIC", priceUsd: 1.16 },
  { name: "Dogecoin", symbol: "DOGE", priceUsd: 0.21 },
];

const CHART_COLORS = [
  "#70FACB",
  "#4DA5FF",
  "#FFC774",
  "#6A84FF",
  "#8FFFD5",
  "#FF8A80",
  "#A1B5FF",
  "#D7FF9A",
];

const TRADITIONAL_ASSETS = [
  { key: "real-estate", name: "Real Estate" },
  { key: "stocks", name: "Stocks" },
  { key: "bonds", name: "Bonds" },
  { key: "private-equity", name: "Private Equity" },
  { key: "venture", name: "Venture Capital" },
  { key: "commodities", name: "Commodities" },
  { key: "gold", name: "Gold" },
  { key: "cash", name: "Cash / Treasury" },
];

const USD_FMT = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const AMOUNT_FMT = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 8,
});

function parsePositiveNumber(value) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function formatForInput(value, decimals) {
  if (!value) return "";
  return value.toFixed(decimals).replace(/\.?0+$/, "");
}

function normalizeMarketAsset(raw) {
  if (!raw) return null;
  const symbol = String(raw.symbol || "").toUpperCase();
  const priceUsd = Number(raw.current_price);
  if (!symbol || !Number.isFinite(priceUsd) || priceUsd <= 0) return null;
  return {
    name: raw.name || symbol,
    symbol,
    priceUsd,
  };
}

function dedupeBySymbol(list) {
  const map = new Map();
  list.forEach((asset) => {
    if (asset && asset.symbol && !map.has(asset.symbol))
      map.set(asset.symbol, asset);
  });
  return Array.from(map.values());
}

export default function PortfolioBuilder() {
  const note = speakerNotes[9];
  const { capital, setCapital } = useCalc2();

  const shellRef = useRef(null);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selected, setSelected] = useState({});
  const [assets, setAssets] = useState(FALLBACK_ASSETS);
  const [queryApiAssets, setQueryApiAssets] = useState([]);
  const [apiState, setApiState] = useState("loading");
  const [queryApiLoading, setQueryApiLoading] = useState(false);
  const [trackTraditional, setTrackTraditional] = useState(false);
  const [selectedTab, setSelectedTab] = useState("all");
  const [traditionalQuery, setTraditionalQuery] = useState("");
  const [traditionalSearchOpen, setTraditionalSearchOpen] = useState(false);
  const [traditionalSelected, setTraditionalSelected] = useState({});

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAssetSymbol, setModalAssetSymbol] = useState("");
  const [modalMode, setModalMode] = useState("USD");
  const [modalAmount, setModalAmount] = useState("");
  const [modalAction, setModalAction] = useState("add");
  const [modalError, setModalError] = useState("");
  const [traditionalModalOpen, setTraditionalModalOpen] = useState(false);
  const [traditionalModalKey, setTraditionalModalKey] = useState("");
  const [traditionalModalName, setTraditionalModalName] = useState("");
  const [traditionalModalAmount, setTraditionalModalAmount] = useState("");
  const [traditionalModalAction, setTraditionalModalAction] = useState("add");
  const [traditionalModalError, setTraditionalModalError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadTopAssets() {
      try {
        const requests = [1, 2].map((page) =>
          fetch(
            `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=${page}&sparkline=false`,
          ),
        );
        const responses = await Promise.all(requests);
        responses.forEach((response) => {
          if (!response.ok) throw new Error(`API error ${response.status}`);
        });
        const data = await Promise.all(
          responses.map((response) => response.json()),
        );
        const normalized = dedupeBySymbol(
          data
            .flat()
            .map((raw) => normalizeMarketAsset(raw))
            .filter(Boolean),
        );
        if (!cancelled && normalized.length) {
          setAssets(normalized);
          setApiState("ready");
        }
      } catch (error) {
        if (!cancelled) {
          setAssets(FALLBACK_ASSETS);
          setApiState("fallback");
        }
      }
    }

    loadTopAssets();
    const refreshId = window.setInterval(loadTopAssets, 120000);
    return () => {
      cancelled = true;
      window.clearInterval(refreshId);
    };
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setQueryApiAssets([]);
      setQueryApiLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      setQueryApiLoading(true);
      try {
        const searchResponse = await fetch(
          `https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal },
        );
        if (!searchResponse.ok)
          throw new Error(`Search error ${searchResponse.status}`);
        const searchData = await searchResponse.json();
        const ids = (searchData.coins || [])
          .slice(0, 15)
          .map((coin) => coin.id)
          .filter(Boolean);

        if (!ids.length) {
          setQueryApiAssets([]);
          setQueryApiLoading(false);
          return;
        }

        const marketsResponse = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${encodeURIComponent(ids.join(","))}&order=market_cap_desc&sparkline=false`,
          { signal: controller.signal },
        );
        if (!marketsResponse.ok)
          throw new Error(`Markets error ${marketsResponse.status}`);
        const marketsData = await marketsResponse.json();
        setQueryApiAssets(
          dedupeBySymbol(
            marketsData.map((raw) => normalizeMarketAsset(raw)).filter(Boolean),
          ),
        );
      } catch (error) {
        if (error.name !== "AbortError") setQueryApiAssets([]);
      } finally {
        if (!controller.signal.aborted) setQueryApiLoading(false);
      }
    }, 280);

    return () => {
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [query]);

  const searchableAssets = useMemo(
    () => dedupeBySymbol([...queryApiAssets, ...assets]),
    [assets, queryApiAssets],
  );

  const assetBySymbol = useMemo(
    () => new Map(searchableAssets.map((asset) => [asset.symbol, asset])),
    [searchableAssets],
  );

  const positions = useMemo(() => {
    return Object.entries(selected)
      .map(([symbol, entry]) => {
        const liveAsset = assetBySymbol.get(symbol);
        const asset = liveAsset || {
          name: entry.name || symbol,
          symbol,
          priceUsd: entry.priceUsd || 0,
        };
        if (!asset) return null;
        const coinAmount = Math.max(0, Number(entry.coinAmount) || 0);
        return {
          asset,
          symbol,
          coinAmount,
          valueUsd: coinAmount * asset.priceUsd,
          mode: entry.mode,
        };
      })
      .filter(Boolean);
  }, [assetBySymbol, selected]);

  const totalUsd = useMemo(
    () => positions.reduce((sum, position) => sum + position.valueUsd, 0),
    [positions],
  );
  const traditionalSelectedUsd = useMemo(
    () =>
      Object.values(traditionalSelected).reduce(
        (sum, item) => sum + parsePositiveNumber(item.amountUsd),
        0,
      ),
    [traditionalSelected],
  );
  const traditionalPositions = useMemo(
    () =>
      Object.values(traditionalSelected).map((item) => ({
        key: item.key,
        name: item.name,
        valueUsd: parsePositiveNumber(item.amountUsd),
      })),
    [traditionalSelected],
  );
  const traditionalUsd = traditionalSelectedUsd;
  const trackedTotalUsd = totalUsd + traditionalUsd;
  const combinedSelectedCount = positions.length + traditionalPositions.length;
  const filteredTraditionalAssets = useMemo(() => {
    if (!trackTraditional) return [];
    const trimmed = traditionalQuery.trim().toLowerCase();
    return TRADITIONAL_ASSETS.filter((asset) => {
      if (traditionalSelected[asset.key]) return false;
      if (!trimmed) return true;
      return asset.name.toLowerCase().includes(trimmed);
    }).slice(0, 8);
  }, [traditionalQuery, traditionalSelected, trackTraditional]);

  useEffect(() => {
    if (totalUsd <= 0) return;
    const rounded = Math.round(totalUsd);
    if (Math.abs(capital - rounded) >= 1) setCapital(rounded);
  }, [capital, setCapital, totalUsd]);

  const filteredAssets = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return searchableAssets.slice(0, 12);
    }
    return searchableAssets.filter(
      (asset) =>
        asset.name.toLowerCase().includes(trimmed) ||
        asset.symbol.toLowerCase().includes(trimmed),
    );
  }, [query, searchableAssets]);

  const chartBg = useMemo(() => {
    if (totalUsd <= 0) {
      return "conic-gradient(from -90deg, rgba(255,255,255,0.12) 0% 100%)";
    }
    let start = 0;
    const segments = positions.map((position, index) => {
      const end =
        index === positions.length - 1
          ? 100
          : start + (position.valueUsd / totalUsd) * 100;
      const segment = `${CHART_COLORS[index % CHART_COLORS.length]} ${start.toFixed(2)}% ${end.toFixed(2)}%`;
      start = end;
      return segment;
    });
    return `conic-gradient(from -90deg, ${segments.join(", ")})`;
  }, [positions, totalUsd]);

  useEffect(() => {
    function onDocClick(event) {
      if (!shellRef.current) return;
      if (!shellRef.current.contains(event.target)) {
        setSearchOpen(false);
        setTraditionalSearchOpen(false);
      }
    }
    function onEsc(event) {
      if (event.key !== "Escape") return;
      setSearchOpen(false);
      setTraditionalSearchOpen(false);
      if (modalOpen) closeModal();
      if (traditionalModalOpen) closeTraditionalModal();
    }
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [modalOpen, traditionalModalOpen]);

  function openAssetModal(asset, action) {
    const existing = selected[asset.symbol];
    const isEdit = action === "edit" && existing;
    setModalAssetSymbol(asset.symbol);
    setModalAction(isEdit ? "edit" : "add");
    setModalMode(isEdit ? existing.mode : "USD");
    if (isEdit) {
      const prefill =
        existing.mode === "USD"
          ? existing.coinAmount * asset.priceUsd
          : existing.coinAmount;
      setModalAmount(formatForInput(prefill, existing.mode === "USD" ? 2 : 8));
    } else {
      setModalAmount("");
    }
    setModalError("");
    setModalOpen(true);
    setSearchOpen(false);
  }

  function closeModal() {
    setModalOpen(false);
    setModalAssetSymbol("");
    setModalMode("USD");
    setModalAmount("");
    setModalAction("add");
    setModalError("");
  }

  function submitModal(event) {
    event.preventDefault();
    const asset = assetBySymbol.get(modalAssetSymbol);
    if (!asset) return;
    const entered = parsePositiveNumber(modalAmount);
    if (entered <= 0) {
      setModalError("Enter an amount greater than 0.");
      return;
    }
    const coinAmount = modalMode === "USD" ? entered / asset.priceUsd : entered;
    setSelected((prev) => ({
      ...prev,
      [asset.symbol]: {
        coinAmount,
        mode: modalMode,
        name: asset.name,
        priceUsd: asset.priceUsd,
      },
    }));
    closeModal();
  }

  function openTraditionalModal(asset, action = "add") {
    const existing = traditionalSelected[asset.key];
    const isEdit = action === "edit" && existing;
    setTraditionalModalKey(asset.key);
    setTraditionalModalName(asset.name);
    setTraditionalModalAction(isEdit ? "edit" : "add");
    setTraditionalModalAmount(
      isEdit ? formatForInput(parsePositiveNumber(existing.amountUsd), 2) : "",
    );
    setTraditionalModalError("");
    setTraditionalModalOpen(true);
    setTraditionalSearchOpen(false);
  }

  function closeTraditionalModal() {
    setTraditionalModalOpen(false);
    setTraditionalModalKey("");
    setTraditionalModalName("");
    setTraditionalModalAmount("");
    setTraditionalModalAction("add");
    setTraditionalModalError("");
  }

  function submitTraditionalModal(event) {
    event.preventDefault();
    const entered = parsePositiveNumber(traditionalModalAmount);
    if (entered <= 0) {
      setTraditionalModalError("Enter an amount greater than 0.");
      return;
    }
    setTraditionalSelected((prev) => ({
      ...prev,
      [traditionalModalKey]: {
        key: traditionalModalKey,
        name: traditionalModalName,
        amountUsd: formatForInput(entered, 2),
      },
    }));
    closeTraditionalModal();
  }

  const modalAsset = modalAssetSymbol
    ? assetBySymbol.get(modalAssetSymbol)
    : null;
  const modalPreview = useMemo(() => {
    if (!modalAsset) return "Enter amount to preview.";
    const amount = parsePositiveNumber(modalAmount);
    if (amount <= 0) return "Enter amount to preview.";
    if (modalMode === "USD") {
      const coinAmount = amount / modalAsset.priceUsd;
      return `Will add ${AMOUNT_FMT.format(coinAmount)} ${modalAsset.symbol}.`;
    }
    const usdAmount = amount * modalAsset.priceUsd;
    return `Will add ${USD_FMT.format(usdAmount)} in value.`;
  }, [modalAmount, modalAsset, modalMode]);
  const traditionalModalPreview = useMemo(() => {
    const amount = parsePositiveNumber(traditionalModalAmount);
    if (amount <= 0) return "Enter amount to preview.";
    return `Will add ${USD_FMT.format(amount)} in value.`;
  }, [traditionalModalAmount]);

  const apiStatusText =
    apiState === "loading"
      ? "Loading live market prices..."
      : apiState === "fallback"
        ? "Live API unavailable. Using fallback asset list."
        : queryApiLoading
          ? "Searching additional assets..."
          : "Live market prices connected.";
  const showCryptoInTab = selectedTab !== "other";
  const showOtherInTab = selectedTab !== "crypto";
  const hasVisibleItems =
    (showCryptoInTab && positions.length > 0) ||
    (showOtherInTab && traditionalPositions.length > 0);

  return (
    <Slide index={0} noteTitle={note.title} noteText={note.text}>
      <div className="pbuilder-shell" ref={shellRef}>
        <div className="pbuilder-left">
          <p className="pbuilder-kicker"></p>
          <h2>
            <span className="accent">Portfolio Builder</span>
          </h2>

          <div className="pbuilder-search-wrap">
            <div className="pbuilder-search-head">
              <label
                htmlFor={
                  trackTraditional
                    ? "pbuilder-traditional-search"
                    : "pbuilder-search"
                }
              >
                {trackTraditional
                  ? "Search and add other assets"
                  : "Search and add assets"}
              </label>
              <button
                type="button"
                className={`pbuilder-other-toggle${trackTraditional ? " active" : ""}`}
                onClick={() => {
                  setTrackTraditional((prev) => !prev);
                  setSearchOpen(false);
                  setTraditionalSearchOpen(false);
                }}
              >
                {trackTraditional ? "Crypto Assets" : "Other Assets"}
              </button>
            </div>
            {!trackTraditional ? (
              <>
                <input
                  id="pbuilder-search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  placeholder="Search BTC, ETH, SOL..."
                  autoComplete="off"
                />
                <p className={`pbuilder-feed-status ${apiState}`}>
                  {apiStatusText}
                </p>
                {searchOpen && (
                  <div className="pbuilder-search-results">
                    {queryApiLoading && (
                      <div className="pbuilder-search-empty">Searching...</div>
                    )}
                    {!queryApiLoading && filteredAssets.length === 0 && (
                      <div className="pbuilder-search-empty">
                        No assets found.
                      </div>
                    )}
                    {filteredAssets.map((asset) => {
                      const isSelected = Boolean(selected[asset.symbol]);
                      return (
                        <button
                          key={asset.symbol}
                          type="button"
                          className={`pbuilder-search-result${isSelected ? " selected" : ""}`}
                          onClick={() =>
                            !isSelected && openAssetModal(asset, "add")
                          }
                          disabled={isSelected}
                        >
                          <div>
                            <div className="pbuilder-search-name">
                              {asset.name} ({asset.symbol})
                            </div>
                            <div className="pbuilder-search-meta">
                              {isSelected
                                ? "Already selected (edit below)"
                                : "Click to set amount"}
                            </div>
                          </div>
                          <strong>{USD_FMT.format(asset.priceUsd)}</strong>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <div className="pbuilder-traditional-wrap">
                <input
                  id="pbuilder-traditional-search"
                  value={traditionalQuery}
                  onChange={(e) => {
                    setTraditionalQuery(e.target.value);
                    setTraditionalSearchOpen(true);
                  }}
                  onFocus={() => setTraditionalSearchOpen(true)}
                  placeholder="Search Real Estate, Stocks, Bonds..."
                  autoComplete="off"
                />
                <p className="pbuilder-feed-status ready">
                  Other assets are excluded from model capital.
                </p>
                {traditionalSearchOpen && (
                  <div className="pbuilder-search-results">
                    {filteredTraditionalAssets.length === 0 && (
                      <div className="pbuilder-search-empty">
                        No categories found.
                      </div>
                    )}
                    {filteredTraditionalAssets.map((asset) => {
                      const isSelected = Boolean(
                        traditionalSelected[asset.key],
                      );
                      return (
                        <button
                          key={asset.key}
                          type="button"
                          className={`pbuilder-search-result${isSelected ? " selected" : ""}`}
                          onClick={() =>
                            !isSelected && openTraditionalModal(asset, "add")
                          }
                          disabled={isSelected}
                        >
                          <div>
                            <div className="pbuilder-search-name">
                              {asset.name}
                            </div>
                            <div className="pbuilder-search-meta">
                              {isSelected
                                ? "Already selected (edit below)"
                                : "Click to set amount"}
                            </div>
                          </div>
                          <strong>OTHER</strong>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="pbuilder-chart-card">
            <button
              type="button"
              className="pbuilder-clear"
              onClick={() => {
                setSelected({});
                setTraditionalSelected({});
              }}
            >
              Clear
            </button>
            <div className="pbuilder-chart" style={{ background: chartBg }}>
              <div className="pbuilder-chart-hole">
                <strong>
                  {totalUsd > 0 ? USD_FMT.format(totalUsd) : "No data"}
                </strong>
                <span>
                  {combinedSelectedCount
                    ? `${combinedSelectedCount} asset${combinedSelectedCount === 1 ? "" : "s"} selected`
                    : "Search to add assets"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pbuilder-right">
          <div className="pbuilder-selected-card">
            <div className="pbuilder-selected-head">
              <h3>Selected Assets</h3>
              <div className="pbuilder-selected-tabs">
                <button
                  type="button"
                  className={selectedTab === "all" ? "active" : ""}
                  onClick={() => setSelectedTab("all")}
                >
                  All
                </button>
                <button
                  type="button"
                  className={selectedTab === "crypto" ? "active" : ""}
                  onClick={() => setSelectedTab("crypto")}
                >
                  Crypto
                </button>
                <button
                  type="button"
                  className={selectedTab === "other" ? "active" : ""}
                  onClick={() => setSelectedTab("other")}
                >
                  Other
                </button>
              </div>
            </div>
            <ul>
              {!hasVisibleItems && (
                <li className="pbuilder-empty">
                  {selectedTab === "crypto"
                    ? "No crypto assets selected yet."
                    : selectedTab === "other"
                      ? "No other assets selected yet."
                      : "No assets selected yet."}
                </li>
              )}
              {showCryptoInTab &&
                positions.map((position) => {
                  const share =
                    totalUsd > 0 ? (position.valueUsd / totalUsd) * 100 : 0;
                  return (
                    <li
                      key={`crypto-${position.symbol}`}
                      className="pbuilder-selected-item"
                    >
                      <p className="pbuilder-selected-line">
                        <span className="pbuilder-selected-title">
                          {position.asset.name} ({position.symbol})
                        </span>{" "}
                        · {AMOUNT_FMT.format(position.coinAmount)}{" "}
                        {position.symbol} · {USD_FMT.format(position.valueUsd)}{" "}
                        · {share.toFixed(1)}%
                      </p>
                      <div className="pbuilder-actions">
                        <button
                          type="button"
                          onClick={() => openAssetModal(position.asset, "edit")}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="ghost pbuilder-remove-x"
                          onClick={() =>
                            setSelected((prev) => {
                              const next = { ...prev };
                              delete next[position.symbol];
                              return next;
                            })
                          }
                          aria-label={`Remove ${position.asset.name}`}
                          title={`Remove ${position.asset.name}`}
                        >
                          ✕
                        </button>
                      </div>
                    </li>
                  );
                })}
              {showOtherInTab &&
                traditionalPositions.map((item) => (
                  <li
                    key={`other-${item.key}`}
                    className="pbuilder-selected-item"
                  >
                    <p className="pbuilder-selected-line">
                      <span className="pbuilder-selected-title">
                        {item.name}
                      </span>{" "}
                      · {USD_FMT.format(item.valueUsd)}
                    </p>
                    <div className="pbuilder-actions">
                      <button
                        type="button"
                        onClick={() => openTraditionalModal(item, "edit")}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="ghost pbuilder-remove-x"
                        onClick={() =>
                          setTraditionalSelected((prev) => {
                            const next = { ...prev };
                            delete next[item.key];
                            return next;
                          })
                        }
                        aria-label={`Remove ${item.name}`}
                        title={`Remove ${item.name}`}
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
          {combinedSelectedCount > 0 && (
            <div className="pbuilder-selected-summary-card">
              <h3>Portfolio Summary</h3>
              <div className="pbuilder-summary pbuilder-summary-rowline">
                <span>Crypto</span>
                <strong>{USD_FMT.format(totalUsd)}</strong>
              </div>
              <div className="pbuilder-summary pbuilder-summary-rowline">
                <span>Traditional</span>
                <strong>{USD_FMT.format(traditionalUsd)}</strong>
              </div>
              <div className="pbuilder-summary">
                <span>Total Assets</span>
                <strong className="accent">{USD_FMT.format(trackedTotalUsd)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {modalOpen && modalAsset && (
        <div className="pbuilder-modal-overlay" onClick={closeModal}>
          <div className="pbuilder-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pbuilder-modal-close"
              onClick={closeModal}
            >
              x
            </button>
            <h3>
              {modalAction === "edit" ? "Edit" : "Add"} {modalAsset.name}
            </h3>
            <p className="pbuilder-modal-price">
              Price: {USD_FMT.format(modalAsset.priceUsd)} per{" "}
              {modalAsset.symbol}
            </p>
            <div className="pbuilder-mode-toggle">
              <button
                type="button"
                className={modalMode === "USD" ? "active" : ""}
                onClick={() => setModalMode("USD")}
              >
                USD
              </button>
              <button
                type="button"
                className={modalMode === "COIN" ? "active" : ""}
                onClick={() => setModalMode("COIN")}
              >
                {modalAsset.symbol}
              </button>
            </div>
            <form onSubmit={submitModal}>
              <label>
                {modalMode === "USD"
                  ? "Amount (USD)"
                  : `Amount (${modalAsset.symbol})`}
              </label>
              <input
                value={modalAmount}
                onChange={(e) => {
                  setModalAmount(e.target.value);
                  setModalError("");
                }}
                placeholder={modalMode === "USD" ? "1000" : "0.25"}
                autoFocus
              />
              <p className="pbuilder-preview">{modalError || modalPreview}</p>
              <div className="pbuilder-modal-actions">
                <button type="button" className="ghost" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {traditionalModalOpen && (
        <div className="pbuilder-modal-overlay" onClick={closeTraditionalModal}>
          <div className="pbuilder-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pbuilder-modal-close"
              onClick={closeTraditionalModal}
            >
              x
            </button>
            <h3>
              {traditionalModalAction === "edit" ? "Edit" : "Add"}{" "}
              {traditionalModalName}
            </h3>
            <p className="pbuilder-modal-price">
              Traditional asset amount in USD.
            </p>
            <form onSubmit={submitTraditionalModal}>
              <label>Amount (USD)</label>
              <input
                value={traditionalModalAmount}
                onChange={(e) => {
                  setTraditionalModalAmount(e.target.value);
                  setTraditionalModalError("");
                }}
                placeholder="100000"
                autoFocus
              />
              <p className="pbuilder-preview">
                {traditionalModalError || traditionalModalPreview}
              </p>
              <div className="pbuilder-modal-actions">
                <button
                  type="button"
                  className="ghost"
                  onClick={closeTraditionalModal}
                >
                  Cancel
                </button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Slide>
  );
}
