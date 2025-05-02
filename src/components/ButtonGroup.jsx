import Button from './Button';
import { useItemsStore } from '../stores/itemsStore';

export default function ButtonGroup() {
  const markAllAsComplete = useItemsStore((state) => state.markAllAsComplete);
  const markAllAsIncomplete = useItemsStore(
    (state) => state.markAllAsIncomplete
  );
  const resetToInitial = useItemsStore((state) => state.resetToInitial);
  const removeAllItems = useItemsStore((state) => state.removeAllItems);

  return (
    <section className='button-group'>
      <Button onClick={markAllAsComplete} buttonType='secondary'>
        Mark all as packed
      </Button>
      <Button onClick={markAllAsIncomplete} buttonType='secondary'>
        Mark all as unpacked
      </Button>
      <Button onClick={resetToInitial} buttonType='secondary'>
        Reset to initial
      </Button>
      <Button onClick={removeAllItems} buttonType='secondary'>
        Remove all items
      </Button>
    </section>
  );
}
