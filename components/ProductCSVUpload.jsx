// components/ProductCSVUpload.jsx
'use client';

import { useState } from 'react';
import Papa from 'papaparse';

export default function ProductCSVUpload() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    
    if (!file) return;

    setLoading(true);
    
    Papa.parse(file, {
      header: true, // First row as headers
      complete: (results) => {
        setProducts(results.data);
        setLoading(false);
        console.log('Parsed products:', results.data);
      },
      error: (error) => {
        console.error('Error parsing CSV:', error);
        setLoading(false);
      }
    });
  };

  const handleSaveToAPI = async () => {
    try {
      const response = await fetch('/api/products/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products })
      });
      
      if (response.ok) {
        alert('Products imported successfully!');
      }
    } catch (error) {
      console.error('Error saving products:', error);
    }
  };

  return (
    <div>
      <input 
        type="file" 
        accept=".csv" 
        onChange={handleFileUpload}
        disabled={loading}
      />
      
      {loading && <p>Loading CSV...</p>}
      
      {products.length > 0 && (
        <>
          <h3>Preview ({products.length} products)</h3>
          <button onClick={handleSaveToAPI}>
            Import {products.length} Products
          </button>
          
          <table>
            <thead>
              <tr>
                {Object.keys(products[0]).map(key => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 5).map((product, index) => (
                <tr key={index}>
                  {Object.values(product).map((value, i) => (
                    <td key={i}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}