import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

function App() {
  const [carros, setCarros] = useState([]);
  const [formData, setFormData] = useState({
    modelo: '', 
    marca: '', 
    ano: '', 
    preco: '', 
    cambio: 'manual'
  });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Carregar carros
  useEffect(() => {
    fetchCarros();
  }, []);

  const fetchCarros = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/carros`);
      if (!response.ok) {
        throw new Error('Erro ao carregar carros');
      }
      const data = await response.json();
      setCarros(data);
    } catch (error) {
      setError('Erro ao conectar com o servidor. Verifique se o backend está rodando.');
      console.error('Erro ao carregar carros:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.modelo || !formData.marca || !formData.ano || !formData.preco) {
      setError('Preencha todos os campos obrigatórios');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const carroData = {
        ...formData,
        ano: parseInt(formData.ano),
        preco: parseFloat(formData.preco)
      };

      if (editingId) {
        // UPDATE
        const response = await fetch(`${API_URL}/carros/${editingId}`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(carroData)
        });

        if (!response.ok) {
          throw new Error('Erro ao atualizar carro');
        }
      } else {
        // CREATE
        const response = await fetch(`${API_URL}/carros`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(carroData)
        });

        if (!response.ok) {
          throw new Error('Erro ao adicionar carro');
        }
      }
      
      await fetchCarros();
      resetForm();
    } catch (error) {
      setError(error.message);
      console.error('Erro ao salvar carro:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (carro) => {
    setFormData({
      modelo: carro.modelo,
      marca: carro.marca,
      ano: carro.ano.toString(),
      preco: carro.preco.toString(),
      cambio: carro.cambio
    });
    setEditingId(carro.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este carro?')) {
      setLoading(true);
      try {
        const response = await fetch(`${API_URL}/carros/${id}`, { 
          method: 'DELETE' 
        });

        if (!response.ok) {
          throw new Error('Erro ao excluir carro');
        }

        await fetchCarros();
      } catch (error) {
        setError(error.message);
        console.error('Erro ao deletar:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const resetForm = () => {
    setFormData({ 
      modelo: '', 
      marca: '', 
      ano: '', 
      preco: '', 
      cambio: 'manual' 
    });
    setEditingId(null);
    setError('');
  };

  const filteredCarros = carros.filter(carro =>
    carro.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    carro.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
    carro.ano.toString().includes(searchTerm) ||
    carro.preco.toString().includes(searchTerm)
  );

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <div className="App">
      <h1>🚗 CRUD de Carros - SQLite + Node.js</h1>
      
      {/* Barra de Pesquisa */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Pesquisar por modelo, marca, ano ou preço..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Mensagens de Erro */}
      {error && (
        <div className="error-message">
          ⚠️ {error}
          <button onClick={() => setError('')} className="error-close">×</button>
        </div>
      )}

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="form-container">
        <h2>{editingId ? 'Editar Carro' : 'Adicionar Novo Carro'}</h2>
        
        <div className="form-row">
          <input
            type="text"
            name="modelo"
            placeholder="Modelo (ex: Fiesta)"
            value={formData.modelo}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="marca"
            placeholder="Marca (ex: Ford)"
            value={formData.marca}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-row">
          <input
            type="number"
            name="ano"
            placeholder="Ano (ex: 2020)"
            value={formData.ano}
            onChange={handleInputChange}
            min="1900"
            max="2100"
            required
          />
          <input
            type="number"
            name="preco"
            placeholder="Preço (ex: 45000)"
            value={formData.preco}
            onChange={handleInputChange}
            min="0"
            step="1000"
            required
          />
        </div>

        <div className="form-row">
          <select
            name="cambio"
            value={formData.cambio}
            onChange={handleInputChange}
          >
            <option value="manual">Manual</option>
            <option value="automatico">Automático</option>
          </select>
        </div>
        
        <div className="form-buttons">
          <button 
            type="submit" 
            disabled={loading}
            className={editingId ? "btn-update" : "btn-add"}
          >
            {loading ? '⏳ Salvando...' : (editingId ? '✅ Atualizar Carro' : '➕ Adicionar Carro')}
          </button>
          
          {editingId && (
            <button 
              type="button" 
              onClick={resetForm}
              className="btn-cancel"
              disabled={loading}
            >
              ❌ Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Lista de Carros */}
      <div className="carros-container">
        <div className="carros-header">
          <h2>Lista de Carros ({filteredCarros.length})</h2>
          <button 
            onClick={fetchCarros} 
            disabled={loading}
            className="btn-refresh"
          >
            🔄 Atualizar
          </button>
        </div>
        
        {loading ? (
          <div className="loading">Carregando carros...</div>
        ) : filteredCarros.length === 0 ? (
          <p className="no-results">
            {carros.length === 0 ? 'Nenhum carro cadastrado.' : 'Nenhum carro encontrado na pesquisa.'}
          </p>
        ) : (
          <div className="carros-grid">
            {filteredCarros.map(carro => (
              <div key={carro.id} className="carro-card">
                <div className="carro-info">
                  <h3>{carro.marca} {carro.modelo}</h3>
                  <p><strong>Ano:</strong> {carro.ano}</p>
                  <p><strong>Preço:</strong> {formatPrice(carro.preco)}</p>
                  <p><strong>Câmbio:</strong> 
                    <span className={`cambio ${carro.cambio}`}>
                      {carro.cambio === 'manual' ? 'Manual' : 'Automático'}
                    </span>
                  </p>
                  <p><strong>ID:</strong> #{carro.id}</p>
                </div>
                <div className="carro-actions">
                  <button 
                    onClick={() => handleEdit(carro)}
                    className="btn-edit"
                    disabled={loading}
                  >
                    ✏️ Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(carro.id)}
                    className="btn-delete"
                    disabled={loading}
                  >
                    🗑️ Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;