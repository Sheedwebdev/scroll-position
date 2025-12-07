import React, { useEffect }  from 'react';
import styled from 'styled-components';

  function ScrollPosition() {
    useScroll();

    return (
      <Wrapper>
        <h1>Scroll to see the scroll position in the console.</h1>
      </Wrapper>
    );
  }

  function useScroll() {
    useEffect(() => {
      function handleScroll() {
        console.log(`X-Position: ${window.scrollX}`, `Y-Position ${window.scrollY}`);
      }

      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
      }
      
    }, []);
  }

  const Wrapper = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    width: 200vw;
    min-height: 200vw;
  `;

export default ScrollPosition;