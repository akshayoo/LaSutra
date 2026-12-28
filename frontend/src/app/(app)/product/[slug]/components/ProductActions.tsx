"use client";
import { ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { mockData } from "@/data/mockData";

export function ProductActions({ price }: { price: number }) {
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const addToBag = () => { if (!size) { setAdded(false); return; } setAdded(true); };
  useEffect(() => { if (!guideOpen) return; const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setGuideOpen(false); }; window.addEventListener("keydown", closeOnEscape); return () => window.removeEventListener("keydown", closeOnEscape); }, [guideOpen]);
  const label = added ? "Added to your bag" : `Add to bag · ₹${price.toLocaleString("en-IN")}`;
  return <>
    <p className="size-caption"><span>CHOOSE YOUR SIZE</span><button type="button" onClick={() => setGuideOpen(true)}>Size guide <ChevronRight size={15}/></button></p>
    <div className="sizes" id="size" role="group" aria-label="Select a size">{mockData.product.sizes.map((value) => <button type="button" key={value} aria-pressed={size === value} className={size === value ? "size-selected" : ""} onClick={() => { setSize(value); setAdded(false); }}>{value}</button>)}</div>
    <button className="add-button" type="button" onClick={addToBag}>{label}</button>
    {!size && <small className="size-hint" aria-live="polite">Choose a size to continue</small>}
    <div className="mobile-sticky-add"><span>{size ? `Size ${size}` : "Select a size"}</span><button type="button" disabled={!size} onClick={addToBag}>{added ? "Added" : "Add to bag"}</button></div>
    {guideOpen && <div className="size-guide-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setGuideOpen(false); }}><section className="size-guide-dialog" role="dialog" aria-modal="true" aria-labelledby="size-guide-title"><button className="size-guide-close" type="button" aria-label="Close size guide" autoFocus onClick={() => setGuideOpen(false)}><X size={19}/></button><span className="kicker dark-kicker">FIND YOUR FIT</span><h2 id="size-guide-title">Size guide</h2><p>Measurements are garment measurements. For a closer fit, choose one size down.</p><div className="size-guide-table-wrap"><table className="size-guide-table"><thead><tr><th>Size</th><th>Chest</th><th>Shoulder</th><th>Length</th></tr></thead><tbody>{mockData.product.sizeGuide.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div><button type="button" className="size-guide-done" onClick={() => setGuideOpen(false)}>Done</button></section></div>}
  </>;
}
