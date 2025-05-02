import { useRef, useState } from 'react';
import Button from './Button';

export default function AddItemForm({ onAddItem }) {
  const [itemText, setItemText] = useState('');
  const inputRef = useRef(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    //basic validation
    if (itemText.trim() === '') {
      // TODO: alert user with toast
      alert("Item can't be empty");
      inputRef.current.focus();
      return;
    }

    onAddItem(itemText);
    setItemText('');
    inputRef.current.focus();
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Add an item</h2>
      <input
        ref={inputRef}
        value={itemText}
        type='text'
        onChange={(e) => {
          setItemText(e.target.value);
        }}
        autoFocus
        placeholder='Enter item name'
      />
      <Button>Add to list</Button>
    </form>
  );
}
