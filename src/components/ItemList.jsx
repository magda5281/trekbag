export default function ItemList({ items }) {
  return (
    <ul>
      {items.map((item) => {
        return <Item key={item.id} item={item} />;
      })}
    </ul>
  );
}

function Item({ item }) {
  return (
    <li className='item'>
      <label htmlFor={item.id}>
        <input checked={item.packed} id={item.id} type='checkbox' />
        {item.name}
      </label>
      <button>❌</button>
    </li>
  );
}
