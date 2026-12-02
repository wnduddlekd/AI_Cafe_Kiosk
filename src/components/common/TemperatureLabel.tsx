export function TemperatureLabel({ value }: { value: string }) {
  return (
    <span className={`temperature-label ${value === "ICE" ? "cold" : "warm"}`}>
      {value === "ICE" ? "차갑게" : "따뜻하게"}
    </span>
  );
}
