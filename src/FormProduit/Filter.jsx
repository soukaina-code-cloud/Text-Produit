import React, { useState } from "react";
import Produits from "./Produits";
import Listing from "./Listing";

export default function Filter({ products ,filtered}) {
  const [acc, setAcc] = useState();
  const [query, setQuery] = useState("");
  const [filtrex, setFiltrex] = useState("tous");

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.prix
      .toString()
      .includes(query);

    const matchPrix =
      filtrex === "superieur"
        ? product.prix > acc
        : filtrex === "inferieur"
        ? product.prix < acc
        : true;

    return matchSearch && matchPrix;
  });

  const resultat = filtered.filter((p)=>{
    if(acc === "")return true;
    if(filtrex === "superieur")return p.prix > Number(acc);
    if(filtrex === "inferieur")return p.prix < Number(acc);
    return true;

  });

  return (
    <div>
      <label>Rechercher</label>
      <input
        type="search"
        value={query}
        onChange={(e) => onSearch(e.target.value)}
      />

      <select
        value={filtrex}
        onChange={(e) => setFiltrex(e.target.value)}
      >
        <option value="tous">Tous</option>
        <option value="superieur">Supérieur</option>
        <option value="inferieur">Inférieur</option>
      </select>

      <input
        type="number"
        value={acc}
        onChange={(e) => setAcc(Number(e.target.value))}
      />

      {resultat.map((p, i) => (
        <div key={p.id ?? i}>
          <input type="checkbox" checked={!!p.quality} readOnly />
          <span>{p.nom} - {p.prix}</span>
        </div>
      ))}

      <Listing products={filteredProducts}/>
    </div>
  );
}
