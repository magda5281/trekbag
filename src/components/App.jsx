import { useState } from 'react';
import BackgroundHeading from './BackgroundHeading';
import Footer from './Footer';
import Header from './Header';
import ItemList from './ItemList';
import SideBar from './SideBar';
import { initialItems } from '../lib/constants';

function App() {
  const [items, setItems] = useState(initialItems);
  return (
    <>
      <BackgroundHeading />
      <main>
        <Header />
        <ItemList items={items} />
        <SideBar items={items} setItems={setItems} />
      </main>
      <Footer />
    </>
  );
}

export default App;
