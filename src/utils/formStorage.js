// Form storage utility using localStorage
const FORMS_KEY = 'survey_forms';

export const saveForm = (formName, formJson) => {
  const forms = getAllForms();
  forms[formName] = formJson;
  localStorage.setItem(FORMS_KEY, JSON.stringify(forms));
};

export const getForm = (formName) => {
  const forms = getAllForms();
  return forms[formName] || null;
};

export const getAllForms = () => {
  const stored = localStorage.getItem(FORMS_KEY);
  return stored ? JSON.parse(stored) : {};
};

export const deleteForm = (formName) => {
  const forms = getAllForms();
  delete forms[formName];
  localStorage.setItem(FORMS_KEY, JSON.stringify(forms));
};

export const getFormsList = () => {
  return Object.keys(getAllForms());
};
