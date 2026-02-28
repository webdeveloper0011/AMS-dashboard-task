import React, { useState } from 'react'
import { Formik, Form, Field } from 'formik'
import * as Yup from 'yup'
import RangeSlider from '../container/components/RangeSlider'
import PopUp from '../container/components/PopUp';
import BodyMap from '../container/components/BodyMap';

// style for selected muscle
const svgStyles = `
  .selected-muscle { fill: red !important; }
`;

// Map SVG Path IDs to actual muscle names
const mapPathToMuscle = (pathId) => {
  const muscleMap = {
    'Path_3406': 'Left Pectoral',
    'Path_3385': 'Right Pectoral',
    'Path_3402': 'Left Trapezius',
    'Path_3386': 'Right Trapezius',
    'Path_3435-2': 'Left Bicep',
    'Path_3436': 'Right Bicep',
    'Path_3443': 'Left Deltoid',
    'Path_3532': 'Right Deltoid',
    // Add more mappings here as you discover them
  };

  return muscleMap[pathId] || pathId; // Return name if found, else original ID
};

const MainPannel = ({ isSidebarVisible }) => {
  // track which body image is displayed
  const [isFront, setIsFront] = useState(true);
  const [popupData, setPopupData] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const initialValues = {
    fatigue: null,
    sleepObstruction: '',
    sleepRating: null,
    pain: '',
    comments: '',
  };

  const validationSchema = Yup.object().shape({
    fatigue: Yup.number()
      .required('*Fatigue is required')
      .min(0, 'Minimum is 0')
      .max(10, 'Maximum is 10'),
    sleepObstruction: Yup.string().required('*Required'),
    sleepRating: Yup.number()
      .required('*Sleep rating is required')
      .min(0, 'Minimum is 0')
      .max(10, 'Maximum is 10'),
    pain: Yup.string().required('*Required'),
    comments: Yup.string().required('Required'),
  });

  const [selectedMuscles, setSelectedMuscles] = React.useState(new Set());

  const handleSubmit = (values, { resetForm }) => {
    console.log('form submitted', values);

    // Map selected path IDs to human-readable muscle names
    const mappedMuscles = Array.from(selectedMuscles).map(mapPathToMuscle);

    setPopupData({ ...values, selectedMuscles: mappedMuscles });
    setIsPopupOpen(true);
    resetForm({ values: initialValues });
    setSelectedMuscles(new Set());
  };


  const toggleBodyImage = (e) => {
    // prevent form submission or button default
    e.preventDefault();
    setIsFront(f => !f);
  };

  const toggleMuscle = React.useCallback((id) => {
    setSelectedMuscles((prev) => {
      const nxt = new Set(prev);
      if (nxt.has(id)) {
        nxt.delete(id);
      } else {
        nxt.add(id);
      }
      return nxt;
    });
  }, []);

  return (
    <>
      <style>{svgStyles}</style>
      <div className={"mainPanel" + (isSidebarVisible ? ' hide' : '')}>
        <div className="middleContent">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12 col-sm-12 col-md-12 col-lg-12">
                <div className="dashboard-section">
                  <div className="form-sec">
                    <Formik
                      initialValues={initialValues}
                      validationSchema={validationSchema}
                      onSubmit={handleSubmit}
                    >
                      {({ values, errors, touched, handleChange, handleBlur, setFieldValue, setFieldTouched }) => (
                        <Form className='fatigue-detls-form'>
                          <div className="row">
                            <div className="col-12 col-sm-12 col-md-6 col-lg-5">
                              <div className="body-svg-card">
                                <div className="card-head">
                                  <p className="card-title">Fatigue Details</p>
                                  <label for="" className="form-label">Q1: Please Indicate area of Soreness</label>
                                </div>
                                <div className="card-body">
                                  <BodyMap
                                    isFront={isFront}
                                    selectedMuscles={selectedMuscles}
                                    toggleMuscle={toggleMuscle}
                                  />
                                </div>
                                <div className="image-rotr-sec">
                                  <button className='img-rotator-btn' onClick={toggleBodyImage}>
                                    <img src="images/image-reload-icon.svg" alt="rotate" />
                                  </button>
                                </div>
                              </div>
                            </div>

                            <div className="col-12 col-sm-12 col-md-6 col-lg-7">

                              {/* card-1 Start  */}
                              <div className="fatique-que-card mb-3">
                                <div className="card-head">
                                  <p className="card-title">Fatigue</p>
                                </div>
                                <label className="form-label">
                                  {touched.fatigue && errors.fatigue && <span style={{ color: 'red' }}>* </span>}
                                  Q2: Please Rate your Fatigue from today's Session
                                </label>
                                <RangeSlider
                                  name="fatigue"
                                  min={0}
                                  max={10}
                                />
                                {touched.fatigue && errors.fatigue && (
                                  <span className="error-msg">{errors.fatigue}</span>
                                )}
                              </div>

                              {/* card-2 Start  */}
                              <div className="fatique-que-card mb-3">
                                <div className="card-head">
                                  <p className="card-title">Sleep</p>
                                </div>
                                <div className="ques-box">
                                  <div className="row g-3">
                                    <div className="col">
                                      <label htmlFor="sleepObstruction" className="form-label">
                                        {touched.sleepObstruction && errors.sleepObstruction && <span style={{ color: 'red' }}>* </span>}
                                        Q1: Do you Experience any Obstruction During Sleeping
                                      </label>
                                    </div>
                                    <div className="col inline-divider">
                                      <div className="form-check form-check-inline">
                                        <Field
                                          className={`form-check-input ${errors.sleepObstruction && touched.sleepObstruction ? 'input-error' : ''}`}
                                          type="radio"
                                          name="sleepObstruction"
                                          id="sleepObstructionYes"
                                          value="yes"
                                        />
                                        <label className="form-check-label" htmlFor="sleepObstructionYes">Yes</label>
                                      </div>
                                      <div className="form-check form-check-inline">
                                        <Field
                                          className={`form-check-input ${errors.sleepObstruction && touched.sleepObstruction ? 'input-error' : ''}`}
                                          type="radio"
                                          name="sleepObstruction"
                                          id="sleepObstructionNo"
                                          value="no"
                                        />
                                        <label className="form-check-label" htmlFor="sleepObstructionNo">No</label>
                                      </div>
                                      {touched.sleepObstruction && errors.sleepObstruction && (
                                        <span className="error-msg">{errors.sleepObstruction}</span>
                                      )}

                                    </div>
                                  </div>
                                </div>


                                <label className="form-label">
                                  {touched.sleepRating && errors.sleepRating && <span style={{ color: 'red' }}>* </span>}
                                  Q2: Please rate your Sleep for yesterday
                                </label>
                                <RangeSlider
                                  name="sleepRating"
                                  min={0}
                                  max={10}
                                />
                                {touched.sleepRating && errors.sleepRating && (
                                  <span className="error-msg">{errors.sleepRating}</span>
                                )}
                              </div>

                              {/* card-3 Start  */}
                              <div className="fatique-que-card">
                                <div className="card-head">
                                  <p className="card-title">Sleep</p>
                                </div>
                                <div className="ques-box">
                                  <div className="row g-3">
                                    <div className="col">
                                      <label htmlFor="pain" className="form-label">
                                        {touched.pain && errors.pain && <span style={{ color: 'red' }}>* </span>}
                                        Q1: DO you feel pain from today session
                                      </label>
                                    </div>
                                    <div className="col inline-divider">
                                      <div className="form-check form-check-inline">
                                        <Field
                                          className={`form-check-input ${errors.pain && touched.pain ? 'input-error' : ''}`}
                                          type="radio"
                                          name="pain"
                                          id="painYes"
                                          value="yes"
                                        />
                                        <label className="form-check-label" htmlFor="painYes">Yes</label>
                                      </div>
                                      <div className="form-check form-check-inline">
                                        <Field
                                          className={`form-check-input ${errors.pain && touched.pain ? 'input-error' : ''}`}
                                          type="radio"
                                          name="pain"
                                          id="painNo"
                                          value="no"
                                        />
                                        <label className="form-check-label" htmlFor="painNo">No</label>
                                      </div>
                                      {touched.pain && errors.pain && (
                                        <span className="error-msg">{errors.pain}</span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                {/* Comments box Start here */}
                                <div className="ques-box">
                                  <label htmlFor="comments" className="form-label">
                                    {touched.comments && errors.comments && <span style={{ color: 'red' }}>* </span>}
                                    Comments
                                  </label>
                                  <textarea
                                    className={`form-control ${errors.comments && touched.comments ? 'input-error' : ''}`}
                                    placeholder="Enter Comments"
                                    id="comments"
                                    name="comments"
                                    value={values.comments}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                  ></textarea>
                                  {touched.comments && errors.comments && (
                                    <span className="error-msg">{errors.comments}</span>
                                  )}
                                </div>
                              </div>
                              {/* card-3 end here         */}
                              <div className="end-buttons">
                                <button type="submit" className='comn-btn '>Save</button>
                              </div>
                            </div>




                          </div>
                        </Form>
                      )}
                    </Formik>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PopUp isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} data={popupData} />
      </div>
    </>
  )
}

export default MainPannel
