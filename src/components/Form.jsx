import "./Form.css";
import useFormValidation from "../hooks/useFormValidation";

const Form = () => {
  const { email, error, handleChange, handleSubmit } = useFormValidation();

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <div className="newletter-form__field">
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          className={`email ${error ? "input-error" : ""}`}
          type="email"
          placeholder="Email Address"
          autoComplete="email"
          value={email}
          onChange={handleChange}
        />
        <button
          className="button-submit button--primary"
          type="submit"
          aria-label="Submit email address"
        >
          <img src="./submit-icon.svg" alt="" />
        </button>
        <span className={`error-icon ${error ? "" : "hidden"}`}>
          <img src="./error-icon.svg" alt="" />
        </span>
      </div>
      <p id="email-error" className={`email-error ${error ? "" : "hidden"}`}>
        Please provide a valid email
      </p>
    </form>
  );
};

export default Form;
