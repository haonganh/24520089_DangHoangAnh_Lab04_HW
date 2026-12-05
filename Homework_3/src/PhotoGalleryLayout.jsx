import React from 'react';
import { useSearchParams } from 'react-router';
import { photos } from './photos.js';
import './styles.css';

export default function PhotoGalleryLayout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const photoId = searchParams.get('photoId');
  const selectedPhoto = photos.find((photo) => photo.id === photoId);
  function selectPhoto(id) {
    const next = new URLSearchParams(searchParams);
    if (id) next.set('photoId', id); else next.delete('photoId');
    setSearchParams(next);
  }
  return <main className="gallery">
    <header><p className="eyebrow">A collection of places</p><h1>Photo gallery</h1><p>Explore a few views from the natural world.</p></header>
    <div className="photo-grid">{photos.map((photo) => <article key={photo.id} className="photo-card"><button type="button" onClick={() => selectPhoto(photo.id)}><img src={photo.src} alt={photo.alt} /><span>{photo.title}</span></button></article>)}</div>
    {selectedPhoto && <section><h2>{selectedPhoto.title}</h2><button onClick={() => selectPhoto(null)}>Close</button></section>}
    {photoId && !selectedPhoto && <p role="alert">Photo not found.</p>}
  </main>;
}
