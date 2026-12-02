type DrinkImageProps = { image: number; small?: boolean };

export function DrinkImage({ image, small = false }: DrinkImageProps) {
  return (
    <div className={`drink-image ${small ? "small" : ""}`}>
      <img src={`/images/drink-${image}.png`} alt="" />
    </div>
  );
}
