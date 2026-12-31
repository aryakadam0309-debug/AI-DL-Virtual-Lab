
import moduleStyles from "./st6sim.module.css";

const styles = new Proxy<Record<string, string>>({}, {
  get: (_target, name) => {
    if (typeof name !== "string") return undefined;
    return moduleStyles[`st6-${name}`] ?? "";
  },
});

export default styles;
