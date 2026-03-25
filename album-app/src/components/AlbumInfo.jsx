function AlbumInfo({ title, artist, year, label }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Исполнитель: {artist}</p>
      <p>Год: {year}</p>
      <p>Лейбл: {label}</p>
    </div>
  );
}

export default AlbumInfo;