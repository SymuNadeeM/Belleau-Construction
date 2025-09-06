const Typogragpy = ({ Variant = "p", className, onClick, text, children }) => {
  return (
    <Variant className={className} onClick={onClick}>
      {children || text}
    </Variant>
  );
};

export default Typogragpy;
