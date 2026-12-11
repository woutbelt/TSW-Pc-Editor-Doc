import React from 'react';
import GraphViewerImpl from './GraphViewer';

export function NodeSummary({ category, context, contextColor = "default", children }) {
  return (
    <div className="h-node-summary">
      <div className="h-node-badges">
        {context && <span className="h-badge h-badge-context" data-color={contextColor}>{context}</span>}
        {category && <span className="h-badge h-badge-category">{category}</span>}
      </div>
      <div className="h-node-desc">
        {children}
      </div>
    </div>
  );
}

export function Parm({ name, id, def, type, tags, children }) {
  return (
    <div className="h-parm">
      <div className="h-parm-header">
        <span className="h-parm-name">{name}</span>
        {id && <span className="h-parm-id">{id}</span>}
        <div className="h-parm-meta">
          {type && <span className="h-parm-type">{type}</span>}
          {def && <span className="h-parm-def">{def}</span>}
          {tags && tags.map((t, i) => <span key={i} className="h-parm-tag">{t}</span>)}
        </div>
      </div>
      <div className="h-parm-body">
        {children}
      </div>
    </div>
  );
}

export function NodeInput({ name, type, children }) {
  const anchorId = name.replace(/[\s/]+/g, '-').toLowerCase();

  return (
    <div className="h-input" id={anchorId}>
      <div className="h-input-header">
        <span className="h-input-name">{name}</span>
        {type && <span className="h-input-type">({type})</span>}
      </div>
      {children != null && children !== false && (
        <div className="h-input-body">{children}</div>
      )}
    </div>
  );
}

// Re-export GraphViewer so src/theme/MDXComponents.js can import it
// from '@site/src/components/NodeDocs' alongside the others.
export { GraphViewerImpl as GraphViewer };
