import React, { useState } from 'react';
import { useField, Field } from 'formik';

const RangeSlider = ({
  min = 0,
  max = 10,
  step = 0.1,
  ...props
}) => {
  const [field, meta, helpers] = useField(props);

  const [internal, setInternal] = useState(min);

  //  form reset
  React.useEffect(() => {
    if (field.value === undefined || field.value === null) {
      setInternal(min);
    }
  }, [field.value, min]);

  // Use field.value if present, fallback to internal state
  const current = field.value !== undefined && field.value !== null ? field.value : internal;

  const handleChange = (e) => {
    const v = parseFloat(e.target.value);
    helpers.setValue(v);
    setInternal(v);
  };

  const handleBlur = () => {
    helpers.setTouched(true);
  };

  const percentage = ((current - min) / (max - min)) * 100;

  // simple red->green 
  const fillColor = () => {
    const pct = percentage / 100;
    const r = Math.round(255 * (1 - pct));
    const g = Math.round(255 * pct);
    return `rgb(${r},${g},0)`;
  };

  return (
    <div className="range-question">
      <div className="range-container">
        <div className="bar-wrapper">
          <div
            className="bar-inner"
            style={{ width: `${percentage}%`, background: fillColor() }}
          ></div>

          <div
            className="pointer"
            style={{ left: `${percentage}%` }}
          ></div>

          <Field
            {...field}
            type="range"
            min={min}
            max={max}
            step={step}
            value={current}
            onChange={handleChange}
            onBlur={handleBlur}
            className="invisible-slider"
          />
        </div>

        <div className="labels">
          {Array.from({ length: max - min + 1 }, (_, i) => min + i).map(
            (num) => (
              <span key={num}>{num}</span>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default RangeSlider;
