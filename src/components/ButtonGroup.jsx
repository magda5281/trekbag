import Button from './Button';
import { useItemsContext } from '../lib/hooks';

export default function ButtonGroup() {
  const {
    handleMarkAllAsComplete,
    handleMarkAllAsIncomplete,
    handleRemoveAllItems,
    handleResetToInitial,
  } = useItemsContext();
  return (
    <section className='button-group'>
      <Button onClick={handleMarkAllAsComplete} buttonType='secondary'>
        Mark all as packed
      </Button>
      <Button onClick={handleMarkAllAsIncomplete} buttonType='secondary'>
        Mark all as unpacked
      </Button>
      <Button onClick={handleResetToInitial} buttonType='secondary'>
        Reset to initial
      </Button>
      <Button onClick={handleRemoveAllItems} buttonType='secondary'>
        Remove all items
      </Button>
    </section>
  );
}
