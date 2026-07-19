import { useState } from "react";
import toast from "react-hot-toast";

const useFormValidation = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  const handleChange = (event) => {
    setEmail(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!validate(trimmedEmail)) {
      setError(true);
      return;
    }

    setEmail("");
    setError(false);
    toast.success("Email submitted successfully!");
  };

  const validate = (emailValue) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailValue);
  };

  return { email, error, handleChange, handleSubmit };
};

export default useFormValidation;
