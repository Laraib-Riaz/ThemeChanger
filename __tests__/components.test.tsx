import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { ThemeProvider } from '../src/design-system/ThemeProvider';
import { Button } from '../src/components/Button';
import { Text } from '../src/components/Text';

function renderWithTheme(node: React.ReactElement) {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<ThemeProvider>{node}</ThemeProvider>);
  });
  return tree;
}

describe('components', () => {
  it('Button renders its label', () => {
    const tree = renderWithTheme(<Button label="Apply" onPress={() => {}} />);
    const json = JSON.stringify(tree.toJSON());
    expect(json).toContain('Apply');
  });

  it('Text renders children', () => {
    const tree = renderWithTheme(<Text>Hello world</Text>);
    expect(JSON.stringify(tree.toJSON())).toContain('Hello world');
  });
});
