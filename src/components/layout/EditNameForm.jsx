import { useState } from 'react';

export default function EditNameForm({ item, label = 'الاسم', onSave, onClose }) {
  const [name, setName] = useState(item?.name || '');

  if (!item) return null;

  return (
    <>
      <h3>✏️ تعديل {label}</h3>
      <div className="field">
        <label>{label}</label>
        <input value={name} onChange={(e) => setName(e.target.value)} autoFocus />
      </div>
      <div className="modal-actions">
        <button className="btn ghost" onClick={onClose}>إلغاء</button>
        <button
          className="btn primary"
          onClick={() => {
            onSave(name);
            onClose();
          }}
        >
          حفظ
        </button>
      </div>
    </>
  );
}
