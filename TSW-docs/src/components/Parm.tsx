import React, { useId } from 'react';

export type ParmTag = 'Watch' | 'Input' | 'Output' | (string & {});

export interface ParmProps {
  /** Display name shown in the Details panel, e.g. "Max Frequency" */
  name: string;
  /** Internal identifier, e.g. "MaxFrequency" */
  id?: string;
  /** Default value */
  def?: string | number | boolean;
  /** Data type, e.g. "float", "bool", "enum" */
  type?: string;
  /** Capability tags, e.g. ['Watch', 'Output'] */
  tags?: ParmTag[];
  children?: React.ReactNode;
}

const TAG_CLASS: Record<string, string> = {
  Watch: 'h-tag-watch',
  Input: 'h-tag-input',
  Output: 'h-tag-output',
};

export function Parm({ name, id, def, type, tags, children }: ParmProps) {
  const fallbackId = useId();
  // Anchor id: prefer the internal id so links are stable and shareable
  const anchorId = id ?? name.replace(/\s+/g, '-').toLowerCase();

  return (
    <div className="h-parm" id={anchorId}>
      <div className="h-parm-header">
        <span className="h-parm-name">{name}</span>
        {id && <span className="h-parm-id">({id})</span>}
        {tags?.length ? (
          <span className="h-parm-tags">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`h-tag ${TAG_CLASS[tag] ?? 'h-tag-other'}`}
              >
                {tag}
              </span>
            ))}
          </span>
        ) : null}
        <span className="h-parm-meta">
          {type !== undefined && (
            <span className="h-parm-type">{type}</span>
          )}
          {def !== undefined && (
            <span className="h-parm-def" title="Default value">
              def: <code>{String(def)}</code>
            </span>
          )}
        </span>
      </div>
      {children != null && children !== false && (
        <div className="h-parm-body">{children}</div>
      )}
    </div>
  );
}

export default Parm;