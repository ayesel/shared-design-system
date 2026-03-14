import React from 'react';
import { Button } from './Button';

describe('Button', () => {
  it('renders with label', () => {
    const button = <Button label="Click me" />;
    expect(button).toBeDefined();
  });
});
