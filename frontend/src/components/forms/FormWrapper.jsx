/**
 * FormWrapper
 * Accessibly wraps interactive forms, intercepting standard submissions.
 */
export const FormWrapper = ({ children, onSubmit, className = '', ...props }) => {
  return (
    <form
      onSubmit={onSubmit}
      className={`space-y-4 ${className}`}
      noValidate
      {...props}
    >
      {children}
    </form>
  );
};

export default FormWrapper;
