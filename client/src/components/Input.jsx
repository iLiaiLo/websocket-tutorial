const Input = (props) => {
  const { name, score, handleNameChange, handleScoreChange, handleSubmit } =
    props;
  return (
    <section className="user-form">
      <label>enter user name</label>
      <input
        type="text"
        value={name}
        onChange={handleNameChange}
        className="input-field"
      />
      <label>enter score</label>
      <input
        type="number"
        value={score}
        min={0}
        onChange={handleScoreChange}
        className="input-field"
      />
      <button onClick={handleSubmit} className="submit-button">
        Submit
      </button>
    </section>
  );
};

export default Input;
