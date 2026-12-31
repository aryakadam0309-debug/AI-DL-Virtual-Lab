
import moduleStyles from "./st4sim.module.css";

const styles = new Proxy<Record<string, string>>({}, {
  get: (_target, name) => {
    if (typeof name !== "string") return undefined;
    return moduleStyles[`st4-${name}`] ?? "";
  },
});

export default styles;
