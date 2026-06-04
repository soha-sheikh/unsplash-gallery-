import PhotoCard from './PhotoCard';

export default function Gallery({ photos }) {
  if (!photos || photos.length === 0) return <p style={{textAlign:'center', color:'#fff'}}>No photos found.</p>;
  
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
      gap: '1.5rem', 
      padding: '1rem',
      justifyContent: 'center' // This centers the items if a row isn't full
    }}>
      {photos.map(photo => <PhotoCard key={photo.id} photo={photo} />)}
    </div>
  );
}