import { useContext } from 'react';
import { ItemsContext } from '../contexts/ItemsContextProvider';
export default function Counter() {
  const { items } = useContext(ItemsContext);
  const totalNumberOfItems = items.length;
  const numberOfItemsPacked = items.filter((item) => !item.packed).length;
  return (
    <p>
      <b>{numberOfItemsPacked}</b> /{totalNumberOfItems} items packed
    </p>
  );
}
