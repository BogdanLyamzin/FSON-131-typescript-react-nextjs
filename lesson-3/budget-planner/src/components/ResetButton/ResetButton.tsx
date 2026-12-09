import { RotateCcw } from "lucide-react";
import styles from "./ResetButton.module.css";

export function ResetButton() {
  return (
    <button className={styles.button} type="button">
      <RotateCcw size={16} aria-hidden="true" />
      Reset expenses
    </button>
  );
}
