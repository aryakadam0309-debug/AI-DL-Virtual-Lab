
import moduleStyles from "./ma1sim.module.css";

const styles = new Proxy<Record<string, string>>(
  {},
  {
    get: (_target, name) =>
      typeof name === "string"
        ? moduleStyles[`ma1-${name}` as keyof typeof moduleStyles] ?? ""
        : undefined,
  }
);

export default styles;
