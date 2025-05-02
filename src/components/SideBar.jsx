import AddItemForm from './AddItemForm';
import ButtonGroup from './ButtonGroup';

import { useItemsContext } from '../lib/hooks';

export default function SideBar() {
  const { onAddItem } = useItemsContext();
  return (
    <div className='sidebar'>
      <AddItemForm onAddItem={onAddItem} />
      <ButtonGroup />
    </div>
  );
}
