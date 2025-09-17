import React from 'react';
import styles from './ui.module.css';

export function Ui(props: React.PropsWithChildren<{ title?: string }>) {
  return (
    <div className={styles['container']}>
      <h1>{props.title || 'Welcome to Ui!'}</h1>
      {props.children}
    </div>
  );
}

export default Ui;
