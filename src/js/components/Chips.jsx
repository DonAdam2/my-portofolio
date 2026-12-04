const Chips = ({ items, className = '' }) => (
  <div className={`chips ${className}`}>
    {items.map((item) => (
      <span className="chip" key={item}>
        {item}
      </span>
    ))}
  </div>
);

export default Chips;
