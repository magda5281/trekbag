import Button from './Button';

export default function ButtonGroup({
  onRemoveAllItems,
  onResetToInitial,
  onMarkAllAsComplete,
  onMarkAllAsIncomplete,
}) {
  const secondaryButtons = [
    {
      text: 'Mark all as packed',
      onClick: onMarkAllAsComplete,
    },
    {
      text: 'Mark all as unpacked',
      onClick: onMarkAllAsIncomplete,
    },
    {
      text: 'Reset to initial',
      onClick: onResetToInitial,
    },
    {
      text: 'Remove all items',
      onClick: onRemoveAllItems,
    },
  ];
  return (
    <section className='button-group'>
      {secondaryButtons.map((button) => (
        <Button
          key={button.text + button.onClick.toString()}
          onClick={button.onClick}
          buttonType='secondary'
        >
          {button.text}
        </Button>
      ))}
    </section>
  );
}
