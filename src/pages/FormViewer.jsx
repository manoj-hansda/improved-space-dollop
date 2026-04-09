import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Survey } from 'survey-react-ui';
import 'survey-core/survey-core.min.css';
import { Model } from 'survey-core';
import { getForm } from '../utils/formStorage';

export default function FormViewer() {
  const { formName } = useParams();
  const navigate = useNavigate();
  const [survey, setSurvey] = useState(null);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [responses, setResponses] = useState(null);

  useEffect(() => {
    try {
      const formJson = getForm(formName);
      if (!formJson) {
        setError(`Form "${formName}" not found`);
        return;
      }

      const surveyModel = new Model(formJson);
      surveyModel.onComplete.add((result) => {
        setResponses(result.data);
        setSubmitted(true);
      });

      setSurvey(surveyModel);
    } catch (err) {
      setError('Error loading form: ' + err.message);
    }
  }, [formName]);

  if (error) {
    return (
      <div className="form-viewer-container">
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

  if (!survey) {
    return (
      <div className="form-viewer-container">
        <div className="loading">Loading form...</div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="form-viewer-container">
        <div className="success-message">
          <h2>Form Submitted Successfully!</h2>
          <div className="responses">
            <h3>Your Responses:</h3>
            <pre>{JSON.stringify(responses, null, 2)}</pre>
          </div>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-viewer-container">
      <div className="form-viewer-header">
        <h1>{formName}</h1>
        <button
          onClick={() => navigate('/')}
          className="btn btn-secondary"
        >
          Back
        </button>
      </div>
      <div className="survey-container">
        <Survey model={survey} />
      </div>
    </div>
  );
}
