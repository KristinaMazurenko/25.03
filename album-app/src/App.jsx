import Album from "./components/Album";

function App() {
  const albums = [
    {
      title: "Random Access Memories",
      artist: "Daft Punk",
      year: 2013,
      label: "Columbia Records",
      cover: "https://ir.ozone.ru/s3/multimedia-x/6414415617.jpg"
    },
    {
      title: "Thriller",
      artist: "Michael Jackson",
      year: 1982,
      label: "Epic Records",
      cover: "https://upload.wikimedia.org/wikipedia/en/5/55/Michael_Jackson_-_Thriller.png"
    },
    {
      title: "1989",
      artist: "Taylor Swift",
      year: 2014,
      label: "Big Machine Records",
      cover: "https://upload.wikimedia.org/wikipedia/en/f/f6/Taylor_Swift_-_1989.png"
    }
  ];

  return (
    <div>
      <h1>Мои любимые альбомы</h1>
        <div style={{ 
          display: "flex", 
          gap: "20px", 
          justifyContent: "center",   
          flexWrap: "wrap",          
          marginTop: "20px"         
        }}>
        {albums.map((album, index) => (
          <Album key={index} {...album} />
    ))}
      </div>
    </div>
  );
}

export default App;