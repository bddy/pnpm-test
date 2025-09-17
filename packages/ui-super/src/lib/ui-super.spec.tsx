import { render } from '@testing-library/react';

import UiSuper from './ui-super';

describe('UiSuper', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UiSuper />);
    expect(baseElement).toBeTruthy();
  });
});
