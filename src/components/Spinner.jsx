import React from 'react';

export default function Spinner({ size = 24 }) {
  const style = {
    width: size,
    height: size,
    border: `${Math.max(2, Math.floor(size / 8))}px solid #e6edf3`,
    borderTop: `${Math.max(2, Math.floor(size / 8))}px solid #0366d6`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    display: 'inline-block',
    verticalAlign: 'middle'
  };

  return (
    <span aria-hidden="true" style={style} />
  );
}
