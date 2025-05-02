export default function ItemList({ items, handleDeleteItem }) {
  return (
    <ul>
      {items.map((item) => {
        return (
          <Item key={item.id} item={item} handleDeleteItem={handleDeleteItem} />
        );
      })}
    </ul>
  );
}

function Item({ item, handleDeleteItem }) {
  return (
    <li className='item'>
      <label htmlFor={item.id}>
        <input checked={item.packed} id={item.id} type='checkbox' />
        {item.name}
      </label>
      <button onClick={() => handleDeleteItem(item.id)}>❌</button>
    </li>
  );
}
