import styled, {css} from "styled-components";

// 📌 : css helper function to generate CSS from template literal with
// interpolations

// const test = css `
//   text-align:center;
//   ${10 > 5 && "background-color: yellow"}
// `;

const Heading = styled.h1`
  ${(props) => props.type === "h1" && css`
    font-size: 3rem;
    font-weight: 600;
  `};

  ${(props) => props.type === "h2" && css`
    font-size: 2rem;
    font-weight: 600;
  `};

  ${(props) => props.type === "h3" && css`
    font-size: 2rem;
    font-weight: 500;
  `};
  
  // 👇 this style right here will be common to all of them
  line-height: 1.4;


`;

export default Heading;