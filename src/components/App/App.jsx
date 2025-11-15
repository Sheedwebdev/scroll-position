import React  from 'react';
import { createGlobalStyle } from 'styled-components';
import ScrollPosition from '../ScrollPosition';

  function App() {
    return (
     <>
      <GlobalStyles />
      <ScrollPosition />
     </>
    );
  }

  const GlobalStyles = createGlobalStyle`
    * {
      margin: 0;
      padding: 0;
      font-family: sans-serif;
    }
 `;
export default App;