import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import Regions from './components/Regions';
import Advantages from './components/Advantages';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Calculator from './components/Calculator';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState<string | undefined>();
  const [modalDetails, setModalDetails] = useState<string | undefined>();

  const openModal = (productOrDetails?: string) => {
    // Check if it's a detailed calculation (contains newlines) or just a product name
    if (productOrDetails && productOrDetails.includes('\n')) {
      setModalDetails(productOrDetails);
      setModalProduct(undefined);
    } else {
      setModalProduct(productOrDetails);
      setModalDetails(undefined);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalProduct(undefined);
    setModalDetails(undefined);
  };

  return (
    <div className="font-['Inter',sans-serif] antialiased">
      <Header onOpenModal={() => openModal()} />
      <Hero onOpenModal={() => openModal()} />
      <Catalog onOpenModal={openModal} />
      <Regions onOpenModal={() => openModal()} />
      <Advantages />
      <Calculator onOpenModal={openModal} />
      <Gallery />
      <Reviews />
      <FAQ />
      <Footer />
      <FloatingButtons onOpenModal={() => openModal()} />
      <ContactForm 
        isOpen={isModalOpen} 
        onClose={closeModal}
        initialProduct={modalProduct}
        initialDetails={modalDetails}
      />
    </div>
  );
}

export default App;
