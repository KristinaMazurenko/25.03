import AlbumInfo from "./AlbumInfo";
import AlbumCover from "./AlbumCover";

function Album(props) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",      
      boxShadow: "2px 2px 12px rgba(0,0,0,0.2)", 
      padding: "10px",
      width: "250px",
      textAlign: "center"        
    }}>
      <AlbumCover cover={props.cover} />
      <AlbumInfo 
        title={props.title}
        artist={props.artist}
        year={props.year}
        label={props.label}
      />
    </div>
  );
}

export default Album;