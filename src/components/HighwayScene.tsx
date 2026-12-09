export function HighwayScene() {
  return (
    <div aria-hidden="true" className="highway-cover absolute inset-0 overflow-hidden">
      <div className="highway-canvas">
        <img
          src="/images/highway-router.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-fill"
          draggable={false}
        />
      </div>
    </div>
  );
}
