import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import FormCreator from './pages/FormCreator';
import FormViewer from './pages/FormViewer';
import FormEditor from './pages/FormEditor';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<FormCreator />} />
        <Route path="/form/:formName" element={<FormViewer />} />
        <Route path="/edit/:formName" element={<FormEditor />} />
      </Routes>
    </Router>
  );
}

export default App;