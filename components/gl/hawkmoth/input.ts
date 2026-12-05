import { MathUtils, Vector2 } from "three";

export class Input {
  readonly mouse = new Vector2();
  readonly uv = new Vector2(0.5, 0.5);
  velocity = 0;
  private previous = new Vector2();
  private pointer = new Vector2();

  connect() {
    this.pointer.set(innerWidth / 2, innerHeight / 2);
    const set = (x: number, y: number) => {
      this.pointer.set(x, y);
    };
    const onMouse = (e: MouseEvent) => set(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => set(e.touches[0].clientX, e.touches[0].clientY);
    addEventListener("mousemove", onMouse);
    addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      removeEventListener("mousemove", onMouse);
      removeEventListener("touchmove", onTouch);
    };
  }

  update(delta: number) {
    const dt = Math.max(delta, 0.0001);
    const k = 1 - Math.exp(-6 * dt);
    const x = MathUtils.lerp(this.mouse.x, (this.pointer.x / innerWidth) * 2 - 1, k);
    const y = MathUtils.lerp(this.mouse.y, -((this.pointer.y / innerHeight) * 2 - 1), k);
    this.velocity = MathUtils.lerp(this.velocity, this.mouse.distanceTo(this.previous) / dt, 0.1);
    this.previous.copy(this.mouse);
    this.mouse.set(x, y);
    this.uv.set((x + 1) / 2, (y + 1) / 2);
  }
}
