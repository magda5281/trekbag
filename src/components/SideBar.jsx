import { useContext } from 'react';
import AddItemForm from './AddItemForm';
import ButtonGroup from './ButtonGroup';
import { ItemsContext } from '../contexts/ItemsContextProvider';

export default function SideBar() {
  const { onAddItem } = useContext(ItemsContext);
  return (
    <div className='sidebar'>
      <AddItemForm onAddItem={onAddItem} />
      <ButtonGroup />
    </div>
  );
}
