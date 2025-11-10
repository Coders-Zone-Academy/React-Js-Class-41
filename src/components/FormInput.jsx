const FormInput = ({
  bond,
  label,
  name,
  register,
  validations,
  error,
  ...othersProps
}) => {
  return (
    <>
      <div>
        <p>
          <label htmlFor={bond}>{label}</label>
          <input id={bond} {...othersProps} {...register(name, validations)} />
        </p>
      </div>
      {error?.type === "pattern" && <p>{error.message}</p>}
      {error?.type === "validate" && <p>{error.message}</p>}
    </>
  );
};

export default FormInput;
