function Button({ label, onClick, variant = 'primary' }) {
  return (
    <button
      className={`custom-btn btn-${variant}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;