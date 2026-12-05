import React from 'react';
import { photos } from './photos.js';
import './styles.css';

export default function PhotoGalleryLayout() {
  return <main className="gallery">
    <header><p className="eyebrow">A collection of places</p><h1>Photo gallery</h1><p>Explore a few views from the natural world.</p></header>
    <div className="photo-grid">{photos.map((photo) => <article key={photo.id} className="photo-card"><img src={photo.src} alt={photo.alt} /><h2>{photo.title}</h2></article>)}</div>
  </main>;
}
