import { Ui } from '@pnpm-test/ui';

import '@pnpm-test/ui/dist/index.css';

export function App() {
  return (
    <div>
      <Ui title="This is the client app">
        <h2>Hello World!</h2>
      </Ui>
    </div>
  );
}

export default App;
