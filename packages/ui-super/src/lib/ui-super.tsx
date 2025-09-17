import styles from './ui-super.module.css';
import { Ui } from '@pnpm-test/ui';

export function UiSuper() {
  return (
    <Ui title="Welcome to Ui Super!">
      <h2 className={styles.red}>I'm an extended Ui!</h2>
    </Ui>
  );
}

export default UiSuper;
