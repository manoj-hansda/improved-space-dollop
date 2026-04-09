import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SurveyCreator, SurveyCreatorComponent } from 'survey-creator-react';
import 'survey-core/survey-core.min.css';
import 'survey-creator-core/survey-creator-core.min.css';
import { saveForm, getForm } from '../utils/formStorage';

export default function FormEditor() {
  const { formName } = useParams();
  const [creator, setCreator] = useState(null);
  const [error, setError] = useState('');
  const surveyCreatorRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const formJson = getForm(formName);
      if (!formJson) {
        setError(`Form "${formName}" not found`);
        return;
      }

      const newCreator = new SurveyCreator({
        startWithNewlyCreatedSurvey: false,
      });
      newCreator.JSON = formJson;
      setCreator(newCreator);
    } catch (err) {
      setError('Error loading form: ' + err.message);
    }
  }, [formName]);

  const handleSaveChanges = () => {
    if (!creator) {
      alert('Creator not initialized');
      return;
    }

    try {
      const formJson = creator.JSON;
      saveForm(formName, formJson);
      alert(`Form "${formName}" updated successfully!`);
      navigate('/');
    } catch (error) {
      alert('Error saving form: ' + error.message);
    }
  };

  if (error) {
    return (
      <div className="form-editor-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-editor-container">
      <div className="editor-header">
        <h1>Edit Form: {formName}</h1>
        <div className="editor-controls">
          <button onClick={handleSaveChanges} className="btn btn-primary">
            Save Changes
          </button>
          <button
            onClick={() => navigate('/')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </div>

      {creator ? (
        <SurveyCreatorComponent creator={creator} ref={surveyCreatorRef} />
      ) : (
        <div className="loading">Loading form...</div>
      )}
    </div>
  );
}
