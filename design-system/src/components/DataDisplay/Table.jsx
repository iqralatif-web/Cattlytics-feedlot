import { useState } from 'react';
import { Checkbox } from '../Forms/Checkbox.jsx';
import { RightCaret, Sort, TagFilled } from '../Icons';
import { cx, useValue } from '../shared.jsx';

export function TableHeaderCell({ label, onSort, sorted }) {
  return (
    <div className="cl-th" role="columnheader" aria-sort={sorted}>
      {label}
      {onSort && (
        <button type="button" aria-label={`Sort by ${label}`} onClick={onSort}>
          <Sort size={16} />
        </button>
      )}
    </div>
  );
}

// Type: Text, Checkbox, Tag, Status, Action.
export function TableCell({ type = 'Text', value, detail, label, ...props }) {
  return (
    <div className={cx('cl-td', `is-${type.toLowerCase()}`)} role="cell">
      {type === 'Checkbox' && <Checkbox aria-label={label} {...props} />}
      {type === 'Tag' && <i><TagFilled size={16} color="#F4B133" /></i>}
      {type === 'Status' && <i />}
      {value}
      {detail && <span>{detail}</span>}
      {type === 'Action' && <button type="button" aria-label={label} {...props}><RightCaret size={16} /></button>}
    </div>
  );
}

const columnsStyle = (columns) => ({ gridTemplateColumns: ['48px', ...columns.map((c) => `${c.width}px`), 'minmax(44px, 1fr)'].join(' ') });

// Style: Default or Alternate. A column is { key, label, width, type, detail, sortable }.
export function TableRow({ columns, row, style = 'Default', selected, onSelect, onOpen }) {
  const name = row[columns[0].key];
  const checked = selected === undefined ? {} : { checked: selected };
  return (
    <div className={cx('cl-tr', style === 'Alternate' && 'is-alternate')} role="row" style={columnsStyle(columns)}>
      <TableCell type="Checkbox" label={`Select ${name}`} onChange={(e) => onSelect?.(e.target.checked)} {...checked} />
      {columns.map((c) => <TableCell key={c.key} type={c.type} value={row[c.key]} detail={c.detail && row[c.detail]} />)}
      <TableCell type="Action" label={`Open ${name}`} onClick={() => onOpen?.(row)} />
    </div>
  );
}

// Every row needs an id. Selection is a list of row ids.
export function Table({ columns, rows, label, selected, defaultSelected = [], onSelect, onOpen }) {
  const [picked, pick] = useValue(selected, defaultSelected, onSelect);
  const [sort, setSort] = useState(null);
  const shown = sort
    ? [...rows].sort((a, b) => sort.direction * String(a[sort.key]).localeCompare(String(b[sort.key]), undefined, { numeric: true }))
    : rows;
  const all = rows.length > 0 && picked.length === rows.length;
  return (
    <div className="cl-table" role="table" aria-label={label}>
      <div className="cl-tr is-header" role="row" style={columnsStyle(columns)}>
        <TableCell type="Checkbox" label="Select all" checked={all} onChange={() => pick(all ? [] : rows.map((r) => r.id))} />
        {columns.map((c) => {
          const on = sort?.key === c.key;
          return (
            <TableHeaderCell
              key={c.key}
              label={c.label}
              sorted={on ? (sort.direction > 0 ? 'ascending' : 'descending') : undefined}
              onSort={c.sortable && (() => setSort({ key: c.key, direction: on ? -sort.direction : 1 }))}
            />
          );
        })}
      </div>
      {shown.map((row, i) => (
        <TableRow
          key={row.id}
          columns={columns}
          row={row}
          style={i % 2 ? 'Alternate' : 'Default'}
          selected={picked.includes(row.id)}
          onSelect={(on) => pick(on ? [...picked, row.id] : picked.filter((id) => id !== row.id))}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
