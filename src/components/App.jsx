import ItemsContextProvider from '../contexts/ItemsContextProvider';
import BackgroundHeading from './BackgroundHeading';
import Footer from './Footer';
import Header from './Header';
import ItemList from './ItemList';
import SideBar from './SideBar';

function App() {
  return (
    <>
      <BackgroundHeading />

      <main>
        <ItemsContextProvider>
          {' '}
          <Header />
          <ItemList />
          <SideBar />
        </ItemsContextProvider>
      </main>
      <Footer />
    </>
  );
}

export default App;
