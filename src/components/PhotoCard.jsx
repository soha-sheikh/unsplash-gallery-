export default function PhotoCard({ photo }) {
  return (
    <div style={{ borderRadius: '8px', overflow: 'hidden', backgroundColor: '#222' }}>
      <img 
        src={photo.urls.small} 
        alt={photo.alt_description} 
        style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
      />
    </div>
  );
}