// Start coding here

export function Alert({ iconFront, label, colorBg }) {
  return (
    <div
      style={{
        borderRadius: "10px",
        padding: "26px 20px",
        display: "flex",
        alignItems: "center",
        columnGap: "10px",
        background: colorBg,
        width: "650px",
        fontSize: "20px",
        fontWeight: "bold",
        color: "#444444",
      }}
    >
      <img src={iconFront} alt="" />
      {label}
    </div>
  );
}
