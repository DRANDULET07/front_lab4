import React, { useState } from "react";

// Форма регистрации: контролируемые инпуты + валидация + preventDefault

function RegistrationForm() {
  // поля формы
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  // ошибки
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [ageError, setAgeError] = useState("");

  // флаг успешной отправки
  const [success, setSuccess] = useState(false);

  // функции валидации
  const validateName = (value) => {
    if (!value.trim()) {
      return "Name is required";
    }
    if (value.trim().length < 2) {
      return "Name must be at least 2 characters";
    }
    return "";
  };

  const validateEmail = (value) => {
    if (!value.trim()) {
      return "Email is required";
    }
    // простой вариант проверки формата
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return "Invalid email format";
    }
    return "";
  };

  const validateAge = (value) => {
    if (!value) {
      return "Age is required";
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
      return "Age must be a number";
    }
    if (num < 18) {
      return "You must be at least 18 years old";
    }
    return "";
  };

  // onChange для каждого поля:
  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    setNameError(validateName(value));
    setSuccess(false);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value));
    setSuccess(false);
  };

  const handleAgeChange = (e) => {
    const value = e.target.value;
    setAge(value);
    setAgeError(validateAge(value));
    setSuccess(false);
  };

  // onSubmit формы
  const handleSubmit = (e) => {
    e.preventDefault(); // не даём странице перезагружаться

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const ageErr = validateAge(age);

    setNameError(nameErr);
    setEmailError(emailErr);
    setAgeError(ageErr);

    // если есть ошибки — не отправляем
    if (nameErr || emailErr || ageErr) {
      setSuccess(false);
      return;
    }

    // если всё ок
    setSuccess(true);

    // очистка полей
    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1>Lab 4.1: Registration Form</h1>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <div style={{ marginBottom: "12px" }}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={handleNameChange}
            style={{ width: "100%", padding: "8px" }}
          />
          {nameError && (
            <p style={{ color: "red", marginTop: "4px" }}>{nameError}</p>
          )}
        </div>

        <div style={{ marginBottom: "12px" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={handleEmailChange}
            style={{ width: "100%", padding: "8px" }}
          />
          {emailError && (
            <p style={{ color: "red", marginTop: "4px" }}>{emailError}</p>
          )}
        </div>

        <div style={{ marginBottom: "12px" }}>
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={handleAgeChange}
            style={{ width: "100%", padding: "8px" }}
          />
          {ageError && (
            <p style={{ color: "red", marginTop: "4px" }}>{ageError}</p>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>

      {success && (
        <p style={{ color: "green", marginTop: "16px" }}>
          Registration successful!
        </p>
      )}
    </div>
  );
}

export default RegistrationForm;