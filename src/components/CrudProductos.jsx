import React, { useState, useEffect } from 'react';

export default function CrudProductos() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !price.trim()) return;

    if (editingId) {
      setProducts(products.map(p => 
        p.id === editingId ? { ...p, name: name.trim(), price: price.trim() } : p
      ));
      alert('Producto actualizado con éxito');
      setEditingId(null);
    } else {
      const newProduct = {
        id: Date.now().toString(),
        name: name.trim(),
        price: price.trim()
      };
      setProducts([...products, newProduct]);
      alert('Producto agregado con éxito');
    }

    setName('');
    setPrice('');
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setPrice(product.price);
  };

  const handleCancel = () => {
    setEditingId(null);
    setName('');
    setPrice('');
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <section className="crud-section">
      <div className="crud-container">
        <h2 className="crud-title">Panel de Administración</h2>
        
        <form onSubmit={handleSubmit} className="crud-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="product-name">Nombre del Producto</label>
              <input 
                type="text" 
                id="product-name" 
                required 
                placeholder="Ej: Router TP-Link Archer" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="product-price">Precio ($)</label>
              <input 
                type="number" 
                id="product-price" 
                required 
                placeholder="Ej: 45000" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId ? 'Actualizar Producto' : 'Guardar Producto'}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancel} className="btn-secondary">
                Cancelar Edición
              </button>
            )}
          </div>
        </form>

        <hr className="crud-divider" />

        <h3 className="crud-subtitle">Inventario de Equipos</h3>
        <div className="table-responsive">
          <table className="crud-table">
            <thead>
              <tr>
                <th>Nombre del Equipo</th>
                <th>Precio</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', color: '#9ca3af' }}>
                    No hay productos registrados.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>${Number(product.price).toLocaleString('es-CL')}</td>
                    <td className="text-center">
                      <button className="btn-edit" onClick={() => handleEdit(product)}>
                        Editar
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(product.id)}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}