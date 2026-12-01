

export default function Background() {
  return (
    <>
      <div className="cosmos-bg" id="cosmos">
        <div className="nebula-layer"></div>
        <div className="nebula-layer-2"></div>
        <canvas id="starfield"></canvas>
        <div className="aurora-mist"></div>
        <div className="cosmic-dust"></div>
      </div>
      <div className="cursor-glow" id="cursorGlow"></div>
    </>
  );
}
