
import moduleStyles from "./ma2sim.module.css";

const styles = new Proxy<Record<string, string>>({}, {
  get: (_target, name) => {
    if (typeof name !== "string") return undefined;
    return moduleStyles[`ma2-${name}`] ?? "";
  },
});

export default styles;
