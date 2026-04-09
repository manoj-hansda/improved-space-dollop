import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SurveyCreator, SurveyCreatorComponent } from 'survey-creator-react';
import 'survey-core/survey-core.min.css';
import 'survey-creator-core/survey-creator-core.min.css';
import { saveForm } from '../utils/formStorage';

export default function FormCreator() {
  const [formName, setFormName] = useState('');
  const [creator, setCreator] = useState(null);
  const surveyCreatorRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const newCreator = new SurveyCreator({
      startWithNewlyCreatedSurvey: true,
    });
    setCreator(newCreator);
  }, []);

  const handleSaveForm = () => {
    if (!formName.trim()) {
      alert('Please enter a form name');
      return;
    }

    if (!creator) {
      alert('Creator not initialized');
      return;
    }

    try {
      const formJson = creator.JSON;
      saveForm(formName, formJson);
      alert(`Form "${formName}" saved successfully!`);
      setFormName('');
      // Clear the creator
      creator.JSON = {};
      navigate('/');
    } catch (error) {
      alert('Error saving form: ' + error.message);
    }
  };

  return (
    <div className="form-creator-container">
      <div className="creator-header">
        <h1>Form Creator</h1>
        <div className="creator-controls">
          <input
            type="text"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="Enter form name..."
            className="form-name-input"
          />
          <button onClick={handleSaveForm} className="btn btn-primary">
            Save Form
          </button>
          <button
            onClick={() => navigate('/')}
            className="btn btn-secondary"
          >
            Back
          </button>
        </div>
      </div>

      {creator && (
        <SurveyCreatorComponent creator={creator} ref={surveyCreatorRef} />
      )}
    </div>
  );
}
