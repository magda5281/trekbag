import Button from './Button';

export default function ButtonGroup({
  onRemoveAllItems,
  onResetToInitial,
  onMarkAllAsComplete,
  onMarkAllAsIncomplete,
}) {
  return (
    <section className='button-group'>
      <Button onClick={onMarkAllAsComplete} buttonType='secondary'>
        Mark all as packed
      </Button>
      <Button onClick={onMarkAllAsIncomplete} buttonType='secondary'>
        Mark all as unpacked
      </Button>
      <Button onClick={onResetToInitial} buttonType='secondary'>
        Reset to initial
      </Button>
      <Button onClick={onRemoveAllItems} buttonType='secondary'>
        Remove all items
      </Button>
    </section>
  );
}
