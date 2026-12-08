import styles from "./badge.module.css";

// @uxid examples/server-components/src/components/badge::Badge
export function Badge() {
  return (
    <span className={styles.badge} data-testid="styled-badge">
      Badge
    </span>
  );
}
