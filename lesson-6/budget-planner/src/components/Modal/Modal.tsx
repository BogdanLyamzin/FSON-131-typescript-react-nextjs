import { useId, useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { ReactNode, MouseEvent } from "react";

import styles from "./Modal.module.css";

type ModalProps = {
  title: string;
  onClose: ()=> void;
  children: ReactNode;
};

export function Modal({ title, onClose, children }: ModalProps) {
  const titleId = useId();

  useEffect(()=> {
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent)=> {
        if(event.key === "Escape") {
            console.log("Close modal click escape");
            onClose();
        }
    }

    document.addEventListener("keydown", handleKeyDown);

    return ()=> {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
    }
  }, [onClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>)=> {
    if(event.target === event.currentTarget) {
        onClose();
    }
  }

  return createPortal(
    <div className={styles.backdrop}  onClick={handleBackdropClick}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}

      >
        <h2 id={titleId}  className={styles.title}>{title}</h2>
        <button
  type="button"
  className={styles.closeButton}
  onClick={onClose}
  aria-label="Close"
  autoFocus
>
  <X size={20} />
</button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
