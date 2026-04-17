import React, { useState } from 'react';
import './PredictionForm.css';

function PredictionForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    restaurantAddress: '',
    deliveryAddress: '',
    prepTime: '',
    trafficLevel: 'medium',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'restaurantAddress':
        if (!value.trim()) {
          error = 'Restaurant address is required';
        }
        break;
      case 'deliveryAddress':
        if (!value.trim()) {
          error = 'Delivery address is required';
        }
        break;
      case 'prepTime':
        if (!value || parseFloat(value) < 0) {
          error = 'Prep time must be positive';
        } else if (parseFloat(value) > 120) {
          error = 'Prep time cannot exceed 120 minutes';
        }
        break;
      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.restaurantAddress.trim()) {
      newErrors.restaurantAddress = 'Restaurant address is required';
    }

    if (!formData.deliveryAddress.trim()) {
      newErrors.deliveryAddress = 'Delivery address is required';
    }

    if (!formData.prepTime || parseFloat(formData.prepTime) < 0) {
      newErrors.prepTime = 'Prep time must be a valid positive number';
    } else if (parseFloat(formData.prepTime) > 120) {
      newErrors.prepTime = 'Prep time cannot exceed 120 minutes';
    }

    return newErrors;
  };

  const getFieldStatus = (fieldName) => {
    if (!touched[fieldName]) return '';
    return errors[fieldName] ? 'error' : 'success';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setTouched({
      restaurantAddress: true,
      deliveryAddress: true,
      prepTime: true,
      trafficLevel: true,
    });

    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit(formData);
  };

  return (
    <form className="prediction-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="restaurantAddress">
          <span className="label-icon">🏪</span>
          Restaurant Address
          <span className="required">*</span>
        </label>
        <input
          id="restaurantAddress"
          type="text"
          name="restaurantAddress"
          placeholder="Enter restaurant location"
          value={formData.restaurantAddress}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={loading}
          className={`form-input ${getFieldStatus('restaurantAddress')}`}
        />
        {touched.restaurantAddress && errors.restaurantAddress && (
          <span className="error-text">⚠️ {errors.restaurantAddress}</span>
        )}
        {touched.restaurantAddress && !errors.restaurantAddress && formData.restaurantAddress && (
          <span className="success-text">✓ Looking good</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="deliveryAddress">
          <span className="label-icon">📍</span>
          Delivery Address
          <span className="required">*</span>
        </label>
        <input
          id="deliveryAddress"
          type="text"
          name="deliveryAddress"
          placeholder="Where should it be delivered?"
          value={formData.deliveryAddress}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={loading}
          className={`form-input ${getFieldStatus('deliveryAddress')}`}
        />
        {touched.deliveryAddress && errors.deliveryAddress && (
          <span className="error-text">⚠️ {errors.deliveryAddress}</span>
        )}
        {touched.deliveryAddress && !errors.deliveryAddress && formData.deliveryAddress && (
          <span className="success-text">✓ Got it</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="prepTime">
            <span className="label-icon">🍳</span>
            Prep Time (min)
            <span className="required">*</span>
          </label>
          <input
            id="prepTime"
            type="number"
            name="prepTime"
            placeholder="e.g., 20"
            min="0"
            max="120"
            value={formData.prepTime}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={loading}
            className={`form-input ${getFieldStatus('prepTime')}`}
          />
          {touched.prepTime && errors.prepTime && (
            <span className="error-text">⚠️ {errors.prepTime}</span>
          )}
          {touched.prepTime && !errors.prepTime && formData.prepTime && (
            <span className="success-text">✓ Valid</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="trafficLevel">
            <span className="label-icon">🚗</span>
            Traffic Level
            <span className="required">*</span>
          </label>
          <select
            id="trafficLevel"
            name="trafficLevel"
            value={formData.trafficLevel}
            onChange={handleChange}
            disabled={loading}
            className="form-select"
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="submit-button"
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="spinner"></span>
            Predicting...
          </>
        ) : (
          <>🎯 Predict Delivery Time</>
        )}
      </button>

      <div className="form-footer">
        <p>All fields are required for accurate predictions</p>
      </div>
    </form>
  );
}

export default PredictionForm;
