import React, { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { photos } from './photos.js';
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
      const target = triggerRef.current;
      if (target?.isConnected) target.focus(); else headingRef.current?.focus();
      triggerRef.current = null;
    }
  }, [selectedPhoto]);
  function selectPhoto(id) {
    const next = new URLSearchParams(searchParams);
    if (id) next.set('photoId', id); else next.delete('photoId');
    setSearchParams(next);
  }
  return <main className="gallery">
    <header><p className="eyebrow">A collection of places</p><h1 ref={headingRef} tabIndex={-1}>Photo gallery</h1><p>Explore a few views from the natural world.</p></header>
    <div className="photo-grid">{photos.map((photo) => <article key={photo.id} className="photo-card"><button type="button" onClick={(event) => { triggerRef.current = event.currentTarget; selectPhoto(photo.id); }}><img src={photo.src} alt={photo.alt} /><span>{photo.title}</span></button></article>)}</div>
    <dialog ref={dialogRef} aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); selectPhoto(null); }} onClose={() => { if (selectedRef.current) selectPhoto(null); }}>
      {selectedPhoto && <><div className="dialog-header"><h2 id="dialog-title">{selectedPhoto.title}</h2><button ref={closeButtonRef} type="button" onClick={() => selectPhoto(null)}>Close</button></div><img className="dialog-photo" src={selectedPhoto.src} alt={selectedPhoto.alt} /></>}
    </dialog>
    {photoId && !selectedPhoto && <p role="alert">Photo not found.</p>}
  </main>;
}
