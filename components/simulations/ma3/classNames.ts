
import moduleStyles from "./ma3sim.module.css";

const styles = new Proxy<Record<string, string>>({}, {
  get: (_target, name) => {
    if (typeof name !== "string") return undefined;
    return moduleStyles[`ma3-${name}`] ?? "";
  },
});

export default styles;
