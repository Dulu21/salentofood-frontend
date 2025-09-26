import React, { useState, useEffect } from 'react'; // Aggiungi questa riga

function NewProductForm() {
  const [formValues, setFormValues] = useState({
    productName: '',
    productDescription: '',
    productPrice: '',
    quantity: '',
    category: '',
    image: null, // Aggiungi un campo per l'immagine
  });

  const [categories, setCategories] = useState([]);

  // Funzione per recuperare le categorie dal server
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/categories');
        const data = await response.json();
        console.log('Dati categorie:', data);
        setCategories(data);
      } catch (error) {
        console.error('Errore durante il recupero delle categorie:', error);
      }
    };

    fetchCategories();
  }, []);

  // Funzione per gestire il cambiamento dei campi del form
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues({ ...formValues, [name]: value });
  };

  // Funzione per gestire il caricamento del file immagine
  const handleImageChange = (event) => {
    setFormValues({ ...formValues, image: event.target.files[0] });
  };

  // Funzione per inviare il form
  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log('Form data:', formValues); 
  
    const formData = new FormData();
    formData.append('image', formValues.image);
    formData.append('productName', formValues.productName);
    formData.append('productDescription', formValues.productDescription);
    formData.append('productPrice', formValues.productPrice);
    formData.append('quantity', formValues.quantity);
    formData.append('category', formValues.category);
  
    try {
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });
      console.log('Risposta dal server:', response);
  
      const data = await response.json();
      console.log('Risultato upload:', data);
  
      if (response.ok) {
        // Prende l'ID dell'immagine (public_id) da Cloudinary
        const imageId = data.imageId; // Utilizza il campo imageId dal risultato dell'upload
  
        const productData = {
          productName: formValues.productName,
          productDescription: formValues.productDescription,
          productPrice: formValues.productPrice,
          quantity: formValues.quantity,
          category: formValues.category,
          imageId: imageId, // Usa l'ID dell'immagine
        };
  
        const productResponse = await fetch('http://localhost:5000/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData),
        });
  
        if (productResponse.ok) {
          console.log('Prodotto inserito con successo');
        }
      }
    } catch (error) {
      console.error('Errore durante l\'upload dell\'immagine:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="productName"
        placeholder="Nome prodotto"
        value={formValues.productName}
        onChange={handleInputChange}
        required
      />
      <input
        type="text"
        name="productDescription"
        placeholder="Descrizione prodotto"
        value={formValues.productDescription}
        onChange={handleInputChange}
        required
      />
      <input
        type="number"
        name="productPrice"
        placeholder="Prezzo"
        value={formValues.productPrice}
        onChange={handleInputChange}
        required
      />
      <input
        type="number"
        name="quantity"
        placeholder="Quantità"
        value={formValues.quantity}
        onChange={handleInputChange}
        required
      />
      <select
        name="category"
        value={formValues.category}
        onChange={handleInputChange}
        required
      >
        <option value="">Seleziona una categoria</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.nome}
          </option>
        ))}
      </select>

      {/*campo per caricare l'immagine */}
      <input
        type="file"
        name="image"
        onChange={handleImageChange}
        required
      />

      <button type="submit">Inserisci Prodotto</button>
    </form>
  );
}

export default NewProductForm;
