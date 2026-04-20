"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

const POPULAR_SEARCHES = ["batman", "dragon", "war", "kingdom", "sword"];

function DragonSVG({ className }) {
  return (
    <svg className={className} viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="105" cy="75" rx="58" ry="24" fill="currentColor" opacity="0.55"/>
      <ellipse cx="162" cy="58" rx="24" ry="15" fill="currentColor" opacity="0.65"/>
      <ellipse cx="183" cy="61" rx="11" ry="8" fill="currentColor" opacity="0.65"/>
      <circle cx="168" cy="52" r="4" fill="currentColor" opacity="1"/>
      <circle cx="169" cy="51" r="1.5" fill="#ff6600" opacity="1"/>
      <path d="M163 46 L169 30 L174 46" fill="currentColor" opacity="0.75"/>
      <path d="M156 44 L160 33 L164 44" fill="currentColor" opacity="0.5"/>
      <path d="M47 77 Q28 88 12 74 Q10 62 22 65 Q35 60 47 72" fill="currentColor" opacity="0.55"/>
      <path d="M12 74 Q4 78 2 70" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      <path d="M88 63 Q55 15 18 8 Q42 30 68 52 Q74 40 92 48 Z" fill="currentColor" opacity="0.38"/>
      <path d="M88 63 Q70 30 40 22" stroke="currentColor" strokeWidth="1.5" opacity="0.25"/>
      <path d="M88 63 Q75 25 55 18" stroke="currentColor" strokeWidth="1.5" opacity="0.25"/>
      <path d="M118 61 Q148 12 190 5 Q168 28 142 50 Q136 38 115 46 Z" fill="currentColor" opacity="0.38"/>
      <path d="M118 61 Q138 25 162 18" stroke="currentColor" strokeWidth="1.5" opacity="0.25"/>
      <path d="M118 61 Q142 28 168 22" stroke="currentColor" strokeWidth="1.5" opacity="0.25"/>
      <path d="M85 94 Q80 112 74 118" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.45"/>
      <path d="M74 118 Q70 122 66 120 M74 118 Q76 124 80 122" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      <path d="M108 96 Q106 114 103 120" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.45"/>
      <path d="M103 120 Q99 124 95 122 M103 120 Q105 126 109 124" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      <path d="M130 93 Q133 111 137 117" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.45"/>
      <path d="M137 117 Q133 122 130 120 M137 117 Q140 123 144 121" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      <path d="M192 59 Q206 48 218 36 Q212 52 218 64 Q208 60 200 70 Q196 60 192 59Z" fill="#e07b39" opacity="0.65"/>
      <path d="M194 61 Q210 50 220 40" stroke="#f5b060" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      <path d="M194 63 Q212 56 222 50" stroke="#ffd080" strokeWidth="1" strokeLinecap="round" opacity="0.35"/>
      <path d="M95 68 Q100 62 105 68 Q100 74 95 68Z" fill="currentColor" opacity="0.3"/>
      <path d="M110 66 Q115 60 120 66 Q115 72 110 66Z" fill="currentColor" opacity="0.3"/>
      <path d="M125 68 Q130 62 135 68 Q130 74 125 68Z" fill="currentColor" opacity="0.3"/>
    </svg>
  );
}

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("dragon");
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("catalog");
  const [hoveredMovie, setHoveredMovie] = useState(null);

  const API_KEY = "ea9475d4";

  useEffect(() => {
    fetchMovies(search);
  }, [search]);

  const fetchMovies = async (query) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`
      );
      const data = await res.json();
      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError("Nenhum título encontrado nos Sete Reinos.");
      }
    } catch {
      setError("Falha ao consultar os arquivos de Westeros.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearch(inputValue.trim());
      setInputValue("");
    }
  };

  const isFavorite = (id) => favorites.some((f) => f.imdbID === id);

  const toggleFavorite = (movie) => {
    setFavorites((prev) =>
      isFavorite(movie.imdbID)
        ? prev.filter((f) => f.imdbID !== movie.imdbID)
        : [...prev, movie]
    );
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((f) => f.imdbID !== id));
  };

  return (
    <div className={styles.app}>
      {/* Background atmosférico com dragões */}
      <div className={styles.bgLayer} aria-hidden="true">
        <div className={styles.bgFire1} />
        <div className={styles.bgFire2} />
        <div className={styles.bgVignette} />
        <div className={styles.bgGrid} />
        <DragonSVG className={styles.dragon1} />
        <DragonSVG className={styles.dragon2} />
        <DragonSVG className={styles.dragon3} />
        <DragonSVG className={styles.dragon4} />
      </div>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>⚔️</span>
            <div>
              <span className={styles.logoTitle}>WESTEROS</span>
              <span className={styles.logoSub}>FILM CHRONICLES</span>
            </div>
          </div>
          <nav className={styles.nav}>
            <button
              className={`${styles.navBtn} ${activeTab === "catalog" ? styles.navBtnActive : ""}`}
              onClick={() => setActiveTab("catalog")}
            >
              📜 Catálogo
            </button>
            <button
              className={`${styles.navBtn} ${activeTab === "favorites" ? styles.navBtnActive : ""}`}
              onClick={() => setActiveTab("favorites")}
            >
              ⭐ Favoritos
              {favorites.length > 0 && (
                <span className={styles.badge}>{favorites.length}</span>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <p className={styles.heroEyebrow}>— Os Arquivos de Westeros —</p>
          <h1 className={styles.heroTitle}>
            O Inverno<br />
            <span className={styles.heroAccent}>Chegou</span>
          </h1>
          <p className={styles.heroSub}>
            Explore as crônicas cinematográficas dos Sete Reinos.
            <br />Busque, descubra e salve suas histórias favoritas.
          </p>

          <form className={styles.searchForm} onSubmit={handleSearch}>
            <div className={styles.searchWrap}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                className={styles.searchInput}
                type="text"
                placeholder="Buscar nos arquivos de Westeros..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button className={styles.searchBtn} type="submit">
                Consultar
              </button>
            </div>
          </form>

          <div className={styles.quickFilters}>
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                className={`${styles.filterChip} ${search === term ? styles.filterChipActive : ""}`}
                onClick={() => setSearch(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </section>

        <div className={styles.sectionDivider}>
          <span className={styles.dividerDragon}>🐉</span>
        </div>

        {/* CATALOG TAB */}
        {activeTab === "catalog" && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.titleLine} />
              Resultados para &ldquo;{search}&rdquo;
              <span className={styles.titleLine} />
            </h2>

            {loading && (
              <div className={styles.loadingWrap}>
                <div className={styles.spinner} />
                <p className={styles.loadingText}>Consultando os arquivos de Westeros...</p>
              </div>
            )}

            {error && !loading && (
              <div className={styles.errorBox}>
                <span>🐺</span> {error}
              </div>
            )}

            {!loading && !error && (
              <div className={styles.grid}>
                {movies.map((movie, i) => (
                  <div
                    key={`${movie.imdbID}-${i}`}
                    className={styles.card}
                    style={{ animationDelay: `${i * 60}ms` }}
                    onMouseEnter={() => setHoveredMovie(movie.imdbID)}
                    onMouseLeave={() => setHoveredMovie(null)}
                  >
                    <div className={styles.cardPosterWrap}>
                      {movie.Poster && movie.Poster !== "N/A" ? (
                        <img
                          src={movie.Poster}
                          alt={movie.Title}
                          className={styles.cardPoster}
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className={styles.cardNoPoster}>
                          <span>⚔️</span>
                          <p>Sem retrato</p>
                        </div>
                      )}
                      <div className={styles.cardOverlay}>
                        <p className={styles.cardYear}>📅 {movie.Year}</p>
                        <p className={styles.cardType}>{movie.Type}</p>
                      </div>
                      {hoveredMovie === movie.imdbID && <div className={styles.cardHoverGlow} />}
                    </div>

                    <div className={styles.cardBody}>
                      <h3 className={styles.cardTitle}>{movie.Title}</h3>
                      <button
                        className={`${styles.favBtn} ${isFavorite(movie.imdbID) ? styles.favBtnActive : ""}`}
                        onClick={() => toggleFavorite(movie)}
                      >
                        {isFavorite(movie.imdbID) ? "★ Favoritado" : "☆ Favoritar"}
                      </button>
                    </div>

                    {isFavorite(movie.imdbID) && <div className={styles.favBadge}>⭐</div>}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* FAVORITES TAB */}
        {activeTab === "favorites" && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.titleLine} />
              Seus Favoritos
              <span className={styles.titleLine} />
            </h2>

            {favorites.length === 0 ? (
              <div className={styles.emptyFav}>
                <span className={styles.emptyIcon}>🏰</span>
                <p>Seu castelo está vazio.</p>
                <p className={styles.emptyHint}>
                  Explore o catálogo e favorite filmes para guardá-los aqui.
                </p>
                <button className={styles.searchBtn} onClick={() => setActiveTab("catalog")}>
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              <>
                <p className={styles.favCount}>
                  {favorites.length} título{favorites.length !== 1 ? "s" : ""} nos seus arquivos
                </p>
                <div className={styles.grid}>
                  {favorites.map((movie, i) => (
                    <div
                      key={movie.imdbID}
                      className={styles.card}
                      style={{ animationDelay: `${i * 60}ms` }}
                    >
                      <div className={styles.cardPosterWrap}>
                        {movie.Poster && movie.Poster !== "N/A" ? (
                          <img
                            src={movie.Poster}
                            alt={movie.Title}
                            className={styles.cardPoster}
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className={styles.cardNoPoster}>
                            <span>⚔️</span>
                            <p>Sem retrato</p>
                          </div>
                        )}
                        <div className={styles.cardOverlay}>
                          <p className={styles.cardYear}>📅 {movie.Year}</p>
                        </div>
                      </div>
                      <div className={styles.cardBody}>
                        <h3 className={styles.cardTitle}>{movie.Title}</h3>
                        <button
                          className={`${styles.favBtn} ${styles.favBtnRemove}`}
                          onClick={() => removeFavorite(movie.imdbID)}
                        >
                          ✕ Remover
                        </button>
                      </div>
                      <div className={styles.favBadge}>⭐</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
      </main>

      <footer className={styles.footer}>
        <p>
          ⚔️ &nbsp;Westeros Film Chronicles &nbsp;·&nbsp; Dados via{" "}
          <a
            href="https://www.omdbapi.com"
            target="_blank"
            rel="noreferrer"
            className={styles.footerLink}
          >
            OMDb API
          </a>
          &nbsp;·&nbsp; Construído com Next.js
        </p>
        <p className={styles.footerQuote}>
          &ldquo;When you play the game of thrones, you win or you die.&rdquo;
        </p>
      </footer>
    </div>
  );
}