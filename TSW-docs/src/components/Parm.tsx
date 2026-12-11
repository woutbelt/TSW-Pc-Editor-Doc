import React from 'react';
import './HoudiniStyle.css';

export function Parm({ name, id, def, type, children }) {
  return (
    <div className="h-parm">
      <div className="h-parm-header">
        <span className="h-parm-name">{name}</span>
        {id && <span className="h-parm-id">({id})</span>}
        <div className="h-parm-meta">
          {type && <span className="h-parm-type">{type}</span>}
          {def && <span className="h-parm-def">{def}</span>}
        </div>
      </div>
      <div className="h-parm-body">
        {children}
      </div>
    </div>
  );
}