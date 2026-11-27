import React, { Children, cloneElement, isValidElement } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageMotion } from '../hooks/usePageMotion';
import './PageMotion.css';
import './PageTheme.css';

export function PageMotion({ children, className = '', motionKey = '' }) {
  const { pathname } = useLocation();
  const ref = usePageMotion(motionKey, pathname);
  return <div key={pathname} ref={ref} className={`motion-page inner-page ${className}`}>{children}</div>;
}

const headingText = children => Children.toArray(children).map(child => (
  typeof child === 'string' || typeof child === 'number' ? String(child)
    : isValidElement(child) ? child.type === 'br' ? ' ' : headingText(child.props.children)
    : ''
)).join('');

export function MotionHeading({ as: Tag = 'h1', children, className = '', ...props }) {
  let index = 0;
  const words = nodes => Children.map(nodes, child => {
    if (typeof child === 'string' || typeof child === 'number') {
      return String(child).split(/(\s+)/).map((word, part) => (
        !word.trim() ? word : (
          <span className="motion-word" key={part}>
            <span className="motion-word__text" style={{ '--word-index': Math.min(index++, 10) }}>{word}</span>
          </span>
        )
      ));
    }
    if (isValidElement(child) && child.props.children) {
      return cloneElement(child, {}, words(child.props.children));
    }
    return child;
  });

  return (
    <Tag {...props} className={`motion-heading ${className}`} data-page-reveal="heading" aria-label={headingText(children).replace(/\s+/g, ' ').trim()}>
      <span aria-hidden="true">{words(children)}</span>
    </Tag>
  );
}
