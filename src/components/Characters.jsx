export function Character({ name, url, clickHandler }) {
  return (
    <div className="charCard" onClick={clickHandler}>
      <img src={url} alt={name} />
      <p className="para">{name}</p>
    </div>
  );
}
