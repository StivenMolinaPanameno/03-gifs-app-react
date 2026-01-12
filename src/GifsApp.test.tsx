import { GifsApp } from './GifsApp';
import {describe, expect, test} from 'vitest';
import {render} from '@testing-library/react';


describe('GifsApp', () => {
  test("should render properly", () => {
    const {container} = render(<GifsApp/>);

    expect(container).toMatchSnapshot();
    
  })
})