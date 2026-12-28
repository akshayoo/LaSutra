"use client";

import {useMemo,useState} from "react";
import {Check,ChevronDown,Star,ThumbsUp} from "lucide-react";
import { mockData } from "@/data/mockData";

type Review={id:number;name:string;date:string;rating:number;title:string;body:string;fit:string;colour:string;helpful:number;photo?:string};
const reviews:Review[] = mockData.product.reviews as Review[];
const ratingCounts = mockData.product.ratingCounts;
const customerPhotos = mockData.product.customerPhotos;
const reviewSummary = mockData.product.reviewSummary;
function Stars({rating,size=15}:{rating:number;size?:number}){return <span className="review-stars" role="img" aria-label={`${rating} out of 5 stars`}>{Array.from({length:5},(_,i)=><Star key={i} size={size} fill={i<rating?"currentColor":"none"}/>)}</span>}

export function Reviews(){
  const [ratingFilter,setRatingFilter]=useState(0);
  const [sort,setSort]=useState("recent");
  const [visibleCount,setVisibleCount]=useState(3);
  const [helpful,setHelpful]=useState<Record<number,number>>({});
  const shown=useMemo(()=>{
    const filtered=reviews.filter(review=>ratingFilter===0||review.rating===ratingFilter);
    return [...filtered].sort((a,b)=>{if(sort==="helpful")return b.helpful-a.helpful;if(sort==="highest")return b.rating-a.rating||Date.parse(b.date)-Date.parse(a.date);if(sort==="lowest")return a.rating-b.rating||Date.parse(b.date)-Date.parse(a.date);return Date.parse(b.date)-Date.parse(a.date)});
  },[ratingFilter,sort]);
  const visibleReviews=shown.slice(0,visibleCount);
  return <section className="reviews-section" aria-labelledby="customer-reviews-title">
    <div className="reviews-heading"><div><span className="kicker dark-kicker">THE FIT CHECK</span><h2 id="customer-reviews-title">Good words from good people.</h2><p>Real-life notes on the fit, feel and little details.</p></div><span className="reviews-sample-note">Sample reviews for preview</span></div>
    <div className="reviews-summary">
      <div className="reviews-score"><strong>{reviewSummary.average.toFixed(1)}</strong><Stars rating={5} size={18}/><p>Based on {reviewSummary.ratings} ratings</p><span>{reviewSummary.recommendPercent}% would recommend</span></div>
      <div className="rating-breakdown" aria-label="Ratings breakdown">{ratingCounts.map(item=><button type="button" key={item.stars} className={ratingFilter===item.stars?"rating-bar selected":"rating-bar"} onClick={()=>{setRatingFilter(ratingFilter===item.stars?0:item.stars);setVisibleCount(3)}} aria-pressed={ratingFilter===item.stars}><span>{item.stars} <Star size={12} fill="currentColor"/></span><i><b style={{width:`${item.count/reviewSummary.ratings*100}%`}}/></i><small>{item.count}</small></button>)}</div>
      <div className="review-photo-summary"><span>COMMUNITY FIT CHECKS</span><div>{customerPhotos.map(photo=><div key={photo.name} role="img" aria-label={`${photo.name}'s customer outfit photo`} className="review-photo-tile" style={{backgroundImage:`url(https://images.unsplash.com/${photo.image}?auto=format&fit=crop&w=240&q=75)`}}/>)}</div><small>Little outfit moments from the community</small></div>
    </div>
    <div className="reviews-toolbar"><div><h3>Customer reviews</h3><span>Showing {visibleReviews.length} of {shown.length} sample reviews</span></div><label>Sort by<select value={sort} onChange={e=>{setSort(e.target.value);setVisibleCount(3)}}><option value="recent">Most recent</option><option value="helpful">Most helpful</option><option value="highest">Highest rating</option><option value="lowest">Lowest rating</option></select></label></div>
    {ratingFilter!==0&&<button className="review-filter-clear" onClick={()=>{setRatingFilter(0);setVisibleCount(3)}}>Showing {ratingFilter}-star reviews · Clear filter</button>}
    <div className="review-list">{visibleReviews.map(review=><article className="review-card" key={review.id}><div className="review-card-top"><div className="review-avatar">{review.name.split(" ").map(part=>part[0]).join("")}</div><div className="review-author"><b>{review.name}</b><span><Check size={12}/> Verified purchase</span></div><time>{review.date}</time></div><div className="review-rating-line"><Stars rating={review.rating}/><span className="review-fit-tag">{review.fit} fit</span></div><h4>{review.title}</h4><p className="review-body">{review.body}</p><div className="review-meta"><span>Colour: {review.colour}</span><button type="button" onClick={()=>setHelpful(counts=>({...counts,[review.id]:(counts[review.id]||0)+1}))}><ThumbsUp size={14}/> Helpful <b>{review.helpful+(helpful[review.id]||0)}</b></button></div>{review.photo&&<div role="img" aria-label={`${review.name}'s outfit photo`} className="review-customer-photo" style={{backgroundImage:`url(https://images.unsplash.com/${review.photo}?auto=format&fit=crop&w=360&q=80)`}}/>}</article>)}</div>
    {visibleReviews.length<shown.length&&<button className="reviews-show-more" type="button" onClick={()=>setVisibleCount(count=>Math.min(count+5,shown.length))}>Show more <ChevronDown size={16}/></button>}
    <p className="reviews-disclaimer">Reviews and ratings are sample content for this frontend preview. They are not connected to customer accounts or a backend.</p>
  </section>
}
