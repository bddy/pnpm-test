import { Ui } from '@pnpm-test/ui';
import { UiSuper } from '@pnpm-test/ui-super';

import styles from './page.module.css';

import '@pnpm-test/ui/dist/index.css';

export default function Index() {
  return (
    <div className={styles.page}>
      <Ui title="This is the client app with Next.js">
        <h2>Hello World!</h2>
      </Ui>
      <UiSuper />
    </div>
  );
}
