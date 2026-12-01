import "./modal.css";

import { IoIosCloseCircleOutline } from "react-icons/io";

const Modal = ({ item, onClose }) => {
  const urlPicture = `${Object.values(item.thumbnail).join(".")}`;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      tabIndex={-1}
      ref={(element) => element?.focus()}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <IoIosCloseCircleOutline />
        </button>

        <img src={urlPicture} alt={item.name || item.title} />
        <h2>{item.name || item.title}</h2>
        <p>{item.description || "Pas de description disponible."}</p>
      </div>
    </div>
  );
};

export default Modal;
