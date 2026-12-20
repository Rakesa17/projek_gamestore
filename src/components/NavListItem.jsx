import React from 'react';

function NavListItem({ item, navOnClick }) {
  return (
    <li>
      <a
        href={`#${item.target}`}
        className={item.active ? 'active' : undefined}
        title={item.name}
        onClick={(e) => {
          e.preventDefault();
          navOnClick(item.target);
        }}
      >
        <i className={`bi ${item.icon}`}></i>
        <span className="navName">{item.name}</span>
      </a>
    </li>
  );
}

export default NavListItem;
