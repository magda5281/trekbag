import AddItemForm from './AddItemForm';
import ButtonGroup from './ButtonGroup';

import { useItemsStore } from '../stores/itemsStore';

export default function SideBar() {
  const addItem = useItemsStore((state) => state.addItem);
  return (
    <div className='sidebar'>
      <AddItemForm onAddItem={addItem} />
      <ButtonGroup />
    </div>
  );
}
