

import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import API from '../api.js';
import './FormBuilder.css';

export default function FormBuilder() {
  const [formName, setFormName] = useState('');
  const [description, setDescription] = useState('');
  const [fields, setFields] = useState([]);

  // ➕ Add a new field
  const addField = () => {
    setFields([...fields, { label: '', type: 'text', required: false }]);
  };

  // ✏️ Update field values
  const handleFieldChange = (index, key, value) => {
    const updated = [...fields];
    updated[index][key] = value;
    setFields(updated);
  };

  // 🔄 Handle drag-and-drop reorder
  const onDragEnd = (result) => {
    if (!result.destination) return;
    const updated = Array.from(fields);
    const [moved] = updated.splice(result.source.index, 1);
    updated.splice(result.destination.index, 0, moved);
    setFields(updated);
  };

  // 💾 Save form
  const saveForm = async () => {
    try {
      await API.post('/api/forms/', { name: formName, description, fields });
      alert('✅ Form saved successfully!');
    } catch (err) {
      console.error("Error saving form:", err);
      alert("❌ Failed to save form. Check console for details.");
    }
  };

  return (
    <div className="form-builder">
      <h2>Form Builder</h2>

      {/* Form details */}
      <div className="fb-controls">
        <input
          type="text"
          placeholder="Form Name"
          value={formName}
          onChange={e => setFormName(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <button className="btn secondary" onClick={addField}>➕ Add Field</button>
      </div>

      {/* Drag and Drop Area */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="fields">
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`fields-list ${snapshot.isDraggingOver ? 'fields-list--dragging' : ''}`}
            >
              {fields.map((field, index) => (
                <Draggable key={index} draggableId={String(index)} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="field-card"
                    >
                      <div className="field-row">
                        <input
                          type="text"
                          placeholder="Label"
                          value={field.label}
                          onChange={e => handleFieldChange(index, 'label', e.target.value)}
                        />
                        <select
                          value={field.type}
                          onChange={e => handleFieldChange(index, 'type', e.target.value)}
                        >
                          <option value="text">Text</option>
                          <option value="number">Number</option>
                          <option value="date">Date</option>
                          <option value="password">Password</option>
                          <option value="email">Email</option>
                          <option value="boolean">Boolean</option>
                        </select>
                        <label className="field-required">
                          <input
                            type="checkbox"
                            checked={field.required}
                            onChange={e => handleFieldChange(index, 'required', e.target.checked)}
                          />
                          Required
                        </label>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* Save button */}
      <div className="fb-actions">
        <button className="btn" onClick={saveForm}>💾 Save Form</button>
      </div>
    </div>
  );
}
