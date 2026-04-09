import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFormsList, deleteForm } from '../utils/formStorage';

export default function Home() {
  const [forms, setForms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadForms();
  }, []);

  const loadForms = () => {
    const formsList = getFormsList();
    setForms(formsList);
  };

  const handleDeleteForm = (formName) => {
    if (window.confirm(`Are you sure you want to delete "${formName}"?`)) {
      deleteForm(formName);
      loadForms();
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Survey Forms Manager</h1>
        <p>Create and manage your surveys</p>
      </header>

      <div className="main-content">
        <div className="actions">
          <button
            onClick={() => navigate('/create')}
            className="btn btn-primary btn-large"
          >
            ➕ Create New Form
          </button>
        </div>

        <div className="forms-section">
          <h2>Available Forms</h2>
          {forms.length === 0 ? (
            <div className="no-forms">
              <p>No forms created yet. Create your first form to get started!</p>
            </div>
          ) : (
            <div className="forms-grid">
              {forms.map((formName) => (
                <div key={formName} className="form-card">
                  <div className="form-card-content">
                    <h3>{formName}</h3>
                  </div>
                  <div className="form-card-actions">
                    <button
                      onClick={() => navigate(`/form/${formName}`)}
                      className="btn btn-primary"
                    >
                      Fill Form
                    </button>
                    <button
                      onClick={() => navigate(`/edit/${formName}`)}
                      className="btn btn-info"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteForm(formName)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
