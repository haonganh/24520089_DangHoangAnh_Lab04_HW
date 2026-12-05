import React, { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { imageUrl, photos } from './photos.js';
import './styles.css';

export default function PhotoGalleryLayout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const photoId = searchParams.get('photoId');
  const selectedPhoto = photos.find((photo) => photo.id === photoId);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const headingRef = useRef(null);
  const selectedRef = useRef(selectedPhoto);
  selectedRef.current = selectedPhoto;
  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedPhoto && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!selectedPhoto && dialog.open) {
      dialog.close();
    }
  }, [selectedPhoto]);
  function selectPhoto(id) {
    const next = new URLSearchParams(searchParams);
    if (id) next.set('photoId', id); else next.delete('photoId');
    setSearchParams(next);
  }
  return <main className="gallery">
    <header><p className="eyebrow">A collection of places</p><h1 ref={headingRef} tabIndex={-1}>Photo gallery</h1><p>Explore a few views from the natural world.</p></header>
    <div className="photo-grid">{photos.map((photo, index) => <article key={photo.id} className="photo-card"><button type="button" onClick={(event) => { triggerRef.current = event.currentTarget; selectPhoto(photo.id); }}><img src={imageUrl(photo, 480)} srcSet={[320, 480, 640, 960].map((width) => `${imageUrl(photo, width)} ${width}w`).join(', ')} sizes="(max-width: 548px) calc(100vw - 48px), (max-width: 818px) calc((100vw - 68px) / 2), 360px" width="480" height="360" fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" alt={photo.alt} /><span>{photo.title}</span></button></article>)}</div>
    <dialog ref={dialogRef} aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); selectPhoto(null); }} onClose={() => { if (selectedRef.current) selectPhoto(null); const target = triggerRef.current; if (target?.isConnected) target.focus(); else headingRef.current?.focus(); triggerRef.current = null; }}>
      {selectedPhoto && <><div className="dialog-header"><h2 id="dialog-title">{selectedPhoto.title}</h2><button ref={closeButtonRef} type="button" onClick={() => selectPhoto(null)}>Close</button></div><img className="dialog-photo" src={imageUrl(selectedPhoto, 1200)} width="1200" height="900" decoding="async" alt={selectedPhoto.alt} /></>}
    </dialog>
    {photoId && !selectedPhoto && <p role="alert">Photo not found.</p>}
  </main>;
}
